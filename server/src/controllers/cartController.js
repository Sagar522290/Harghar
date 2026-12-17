const mongoose = require("mongoose");
const Cart = require("../models/cartModel");
const Product = require("../models/productModel");

async function getCart(request, response) {
  const cart = await Cart.findOne({ user: request.user.id }).populate(
    "items.product",
    "name price stock images isActive",
  );
  response.json({ success: true, data: cart || { items: [] } });
}

async function setCartItem(request, response) {
  const { productId } = request.params;
  const { quantity } = request.body || {};
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    response.status(400).json({ success: false, message: "Product ID is invalid." });
    return;
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) {
    response.status(400).json({ success: false, message: "Quantity must be an integer from 1 to 1000." });
    return;
  }

  const product = await Product.findOne({ _id: productId, isActive: true }).select("stock");
  if (!product) {
    response.status(404).json({ success: false, message: "Product not found." });
    return;
  }
  if (quantity > product.stock) {
    response.status(409).json({ success: false, message: "Requested quantity exceeds available stock." });
    return;
  }

  const cart = (await Cart.findOne({ user: request.user.id })) || new Cart({ user: request.user.id, items: [] });
  const existingItem = cart.items.find((item) => String(item.product) === productId);
  if (existingItem) {
    existingItem.quantity = quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }
  await cart.save();
  await cart.populate("items.product", "name price stock images isActive");
  response.json({ success: true, data: cart });
}

async function removeCartItem(request, response) {
  const { productId } = request.params;
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    response.status(400).json({ success: false, message: "Product ID is invalid." });
    return;
  }

  const cart = await Cart.findOne({ user: request.user.id });
  if (!cart) {
    response.json({ success: true, data: { items: [] } });
    return;
  }
  cart.items = cart.items.filter((item) => String(item.product) !== productId);
  await cart.save();
  await cart.populate("items.product", "name price stock images isActive");
  response.json({ success: true, data: cart });
}

module.exports = { getCart, removeCartItem, setCartItem };