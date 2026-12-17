const express = require("express");
const { getCart, removeCartItem, setCartItem } = require("../controllers/cartController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.get("/", getCart);
router.put("/items/:productId", setCartItem);
router.delete("/items/:productId", removeCartItem);

module.exports = router;