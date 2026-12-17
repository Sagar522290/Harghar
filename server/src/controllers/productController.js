const mongoose = require("mongoose");
const Category = require("../models/categoryModel");
const Product = require("../models/productModel");

function parsePage(value, fallback, maximum) {
  if (value === undefined) {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? Math.min(parsed, maximum) : null;
}

async function listProducts(request, response) {
  const page = parsePage(request.query.page, 1, 100000);
  const limit = parsePage(request.query.limit, 20, 100);
  if (page === null || limit === null) {
    response.status(400).json({ success: false, message: "page and limit must be positive integers." });
    return;
  }
  const filter = { isActive: true };

  if (typeof request.query.category === "string" && request.query.category.trim()) {
    const categoryValue = request.query.category.trim();
    const category = await Category.findOne({
      isActive: true,
      $or: [{ slug: categoryValue.toLowerCase() }, { name: categoryValue }],
    }).select("_id");
    filter.category = category ? category._id : { $in: [] };
  }

  if (typeof request.query.q === "string" && request.query.q.trim()) {
    const search = request.query.q.trim().slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.name = { $regex: search, $options: "i" };
  }

  for (const key of ["minPrice", "maxPrice"]) {
    if (request.query[key] !== undefined) {
      const price = Number(request.query[key]);
      if (!Number.isFinite(price) || price < 0) {
        response.status(400).json({ success: false, message: `${key} must be a non-negative number.` });
        return;
      }
      filter.price = filter.price || {};
      filter.price[key === "minPrice" ? "$gte" : "$lte"] = price;
    }
  }

  if (filter.price && filter.price.$gte !== undefined && filter.price.$lte !== undefined && filter.price.$gte > filter.price.$lte) {
    response.status(400).json({ success: false, message: "minPrice cannot be greater than maxPrice." });
    return;
  }

  const [data, total] = await Promise.all([
    Product.find(filter)
      .populate("category", "name slug")
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);
  response.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

async function getProduct(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.productId)) {
    response.status(400).json({ success: false, message: "Product ID is invalid." });
    return;
  }
  const product = await Product.findOne({ _id: request.params.productId, isActive: true })
    .populate("category", "name slug")
    .lean();
  if (!product) {
    response.status(404).json({ success: false, message: "Product not found." });
    return;
  }
  response.json({ success: true, data: product });
}

function parseProductInput(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const price = Number(body.price);
  const stock = Number(body.stock);
  const images = Array.isArray(body.images)
    ? body.images.filter((image) => typeof image === "string" && image.trim()).map((image) => image.trim()).slice(0, 10)
    : [];
  const compareAtPrice = body.compareAtPrice === null || body.compareAtPrice === "" || body.compareAtPrice === undefined
    ? null
    : Number(body.compareAtPrice);
  const discountPercent = body.discountPercent === "" || body.discountPercent === undefined
    ? 0
    : Number(body.discountPercent);
  const offerName = typeof body.offerName === "string" ? body.offerName.trim().slice(0, 120) : "";
  const offerEndsAt = body.offerEndsAt ? new Date(body.offerEndsAt) : null;

  if (name.length < 2 || name.length > 160) return null;
  if (!mongoose.Types.ObjectId.isValid(category)) return null;
  if (!Number.isFinite(price) || price < 0) return null;
  if (!Number.isInteger(stock) || stock < 0) return null;
  if (description.length > 5000) return null;
  if (compareAtPrice !== null && (!Number.isFinite(compareAtPrice) || compareAtPrice < price)) return null;
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) return null;
  if (offerEndsAt !== null && Number.isNaN(offerEndsAt.getTime())) return null;
  return { name, description, category, price, stock, images, compareAtPrice, discountPercent, offerName, offerEndsAt };
}

async function createProduct(request, response) {
  const input = parseProductInput(request.body || {});
  if (!input) {
    response.status(400).json({ success: false, message: "Enter a valid name, category, price, and stock." });
    return;
  }
  if (!await Category.exists({ _id: input.category, isActive: true })) {
    response.status(400).json({ success: false, message: "Choose a valid category." });
    return;
  }
  const product = await Product.create(input);
  await product.populate("category", "name slug");
  response.status(201).json({ success: true, data: product });
}

async function updateProduct(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.productId)) {
    response.status(400).json({ success: false, message: "Product ID is invalid." });
    return;
  }
  const input = parseProductInput(request.body || {});
  if (!input) {
    response.status(400).json({ success: false, message: "Enter a valid name, category, price, and stock." });
    return;
  }
  if (!await Category.exists({ _id: input.category, isActive: true })) {
    response.status(400).json({ success: false, message: "Choose a valid category." });
    return;
  }
  const product = await Product.findByIdAndUpdate(
    request.params.productId,
    { $set: input },
    { new: true, runValidators: true },
  ).populate("category", "name slug");
  if (!product) {
    response.status(404).json({ success: false, message: "Product not found." });
    return;
  }
  response.json({ success: true, data: product });
}

async function deleteProduct(request, response) {
  if (!mongoose.Types.ObjectId.isValid(request.params.productId)) {
    response.status(400).json({ success: false, message: "Product ID is invalid." });
    return;
  }
  const product = await Product.findByIdAndUpdate(
    request.params.productId,
    { $set: { isActive: false } },
    { new: true },
  );
  if (!product) {
    response.status(404).json({ success: false, message: "Product not found." });
    return;
  }
  response.json({ success: true, message: "Product removed.", data: product });
}

module.exports = { getProduct, listProducts, createProduct, updateProduct, deleteProduct };