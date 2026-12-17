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

module.exports = { getProduct, listProducts };