const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160, index: "text" },
    description: { type: String, trim: true, maxlength: 5000, default: "" },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    images: {
      type: [{ type: String, trim: true, maxlength: 2048 }],
      default: [],
      validate: (images) => images.length <= 10,
    },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

module.exports = mongoose.models.Product || mongoose.model("Product", productSchema);