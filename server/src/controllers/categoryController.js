const mongoose = require("mongoose");
const Category = require("../models/categoryModel");

async function listCategories(_request, response) {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 }).lean();
  response.json({ success: true, data: categories });
}

async function getCategory(request, response) {
  const { idOrSlug } = request.params;
  const criteria = mongoose.Types.ObjectId.isValid(idOrSlug)
    ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug.toLowerCase() }] }
    : { slug: idOrSlug.toLowerCase() };
  const category = await Category.findOne({ ...criteria, isActive: true }).lean();

  if (!category) {
    response.status(404).json({ success: false, message: "Category not found." });
    return;
  }
  response.json({ success: true, data: category });
}

module.exports = { getCategory, listCategories };