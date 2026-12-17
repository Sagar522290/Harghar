const mongoose = require("mongoose");
const Cart = require("../models/cartModel");
const Order = require("../models/orderModel");

function isValidAddress(address) {
  const maximumLengths = {
    name: 100,
    phone: 30,
    street: 200,
    city: 100,
    postalCode: 20,
    country: 80,
  };
  return (
    address &&
    typeof address === "object" &&
    Object.entries(maximumLengths).every(
      ([field, maximum]) =>
        typeof address[field] === "string" &&
        address[field].trim().length > 0 &&
        address[field].trim().length <= maximum,
    )
  );
}

async function clearCartIfUnchanged(userId, updatedAt) {
  await Cart.updateOne({ user: userId, updatedAt }, { $set: { items: [] } });
}

async function listOrders(request, response) {
  const orders = await Order.find({ user: request.user.id }).sort({ createdAt: -1 }).limit(50).lean();
  response.json({ success: true, data: orders });
}

async function getOrder(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.orderId)) {
    response.status(400).json({ success: false, message: "Order ID is invalid." });
    return;
  }
  const order = await Order.findOne({ _id: request.params.orderId, user: request.user.id }).lean();
  if (!order) {
    response.status(404).json({ success: false, message: "Order not found." });
    return;
  }
  response.json({ success: true, data: order });
}

async function createOrder(request, response) {
  const idempotencyKey = request.get("Idempotency-Key");
  const shippingAddress = request.body && request.body.shippingAddress;
  if (typeof idempotencyKey !== "string" || idempotencyKey.trim().length < 8 || idempotencyKey.length > 128) {
    response.status(400).json({ success: false, message: "An Idempotency-Key header of 8-128 characters is required." });
    return;
  }
  if (!isValidAddress(shippingAddress)) {
    response.status(400).json({
      success: false,
      message: "Shipping address must include name, phone, street, city, postalCode, and country.",
    });
    return;
  }

  const normalizedKey = idempotencyKey.trim();
  const previousOrder = await Order.findOne({ user: request.user.id, idempotencyKey: normalizedKey });
  if (previousOrder) {
    await clearCartIfUnchanged(request.user.id, previousOrder.sourceCartUpdatedAt);
    response.json({ success: true, data: previousOrder });
    return;
  }

  const cart = await Cart.findOne({ user: request.user.id }).populate("items.product", "name price stock isActive");
  if (!cart || cart.items.length === 0) {
    response.status(400).json({ success: false, message: "Your cart is empty." });
    return;
  }

  const items = [];
  for (const cartItem of cart.items) {
    const product = cartItem.product;
    if (!product || !product.isActive) {
      response.status(409).json({ success: false, message: "A product in your cart is no longer available." });
      return;
    }
    if (cartItem.quantity > product.stock) {
      response.status(409).json({
        success: false,
        message: `Not enough stock for ${product.name}. Update your cart and try again.`,
      });
      return;
    }
    items.push({
      product: product._id,
      name: product.name,
      unitPrice: product.price,
      quantity: cartItem.quantity,
    });
  }

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  let order;
  try {
    order = await Order.create({
      user: request.user.id,
      idempotencyKey: normalizedKey,
      sourceCartUpdatedAt: cart.updatedAt,
      items,
      shippingAddress,
      total,
    });
  } catch (error) {
    if (error.code !== 11000) {
      throw error;
    }
    order = await Order.findOne({ user: request.user.id, idempotencyKey: normalizedKey });
    if (!order) {
      throw error;
    }
    await clearCartIfUnchanged(request.user.id, order.sourceCartUpdatedAt);
    response.json({ success: true, data: order });
    return;
  }

  await clearCartIfUnchanged(request.user.id, cart.updatedAt);
  response.status(201).json({ success: true, data: order });
}

async function listAdminOrders(request, response) {
  const status = typeof request.query.status === "string" ? request.query.status : "";
  const search = typeof request.query.search === "string" ? request.query.search.trim() : "";
  const filter = {};
  if (status && status !== "all") filter.status = status;
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { "shippingAddress.name": { $regex: escaped, $options: "i" } },
      { "shippingAddress.city": { $regex: escaped, $options: "i" } },
      { "items.name": { $regex: escaped, $options: "i" } },
      { idempotencyKey: { $regex: escaped, $options: "i" } },
    ];
  }
  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(500)
    .lean();
  response.json({ success: true, data: orders });
}

async function updateAdminOrder(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.orderId)) {
    response.status(400).json({ success: false, message: "Order ID is invalid." });
    return;
  }
  const status = request.body && request.body.status;
  const allowed = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
  if (!allowed.includes(status)) {
    response.status(400).json({ success: false, message: "Choose a valid order status." });
    return;
  }
  const order = await Order.findByIdAndUpdate(
    request.params.orderId,
    { $set: { status } },
    { new: true, runValidators: true },
  ).populate("user", "name email");
  if (!order) {
    response.status(404).json({ success: false, message: "Order not found." });
    return;
  }
  response.json({ success: true, data: order });
}

async function listReturnRequests(request, response) {
  const status = typeof request.query.status === "string" ? request.query.status : "all";
  const filter = { "returnRequest.status": { $ne: null } };
  if (status !== "all") filter["returnRequest.status"] = status;
  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ "returnRequest.requestedAt": -1 })
    .lean();
  response.json({ success: true, data: orders });
}

async function updateReturnRequest(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.orderId)) {
    response.status(400).json({ success: false, message: "Order ID is invalid." });
    return;
  }
  const status = request.body && request.body.status;
  const allowed = ["approved", "rejected", "refunded"];
  if (!allowed.includes(status)) {
    response.status(400).json({ success: false, message: "Choose a valid return status." });
    return;
  }
  const refundAmount = Number(request.body.refundAmount);
  if (status === "refunded" && (!Number.isFinite(refundAmount) || refundAmount < 0)) {
    response.status(400).json({ success: false, message: "Enter a valid refund amount." });
    return;
  }
  const order = await Order.findOneAndUpdate(
    { _id: request.params.orderId, "returnRequest.status": { $ne: null } },
    {
      $set: {
        "returnRequest.status": status,
        "returnRequest.notes": typeof request.body.notes === "string" ? request.body.notes.trim().slice(0, 1000) : "",
        "returnRequest.refundAmount": status === "refunded" ? refundAmount : 0,
        "returnRequest.processedAt": new Date(),
      },
    },
    { new: true, runValidators: true },
  ).populate("user", "name email");
  if (!order) {
    response.status(404).json({ success: false, message: "Return request not found." });
    return;
  }
  response.json({ success: true, data: order });
}

module.exports = {
  createOrder,
  getOrder,
  listOrders,
  listAdminOrders,
  updateAdminOrder,
  listReturnRequests,
  updateReturnRequest,
};