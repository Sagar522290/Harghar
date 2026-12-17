const express = require("express");
const {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} = require("../controllers/productController");
const { requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", listProducts);
router.get("/:productId", getProduct);
router.post("/", requireAdmin, createProduct);
router.patch("/:productId", requireAdmin, updateProduct);
router.delete("/:productId", requireAdmin, deleteProduct);

module.exports = router;