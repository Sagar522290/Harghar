const express = require("express");
const { createOrder, getOrder, listOrders } = require("../controllers/orderController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.get("/", listOrders);
router.post("/", createOrder);
router.get("/:orderId", getOrder);

module.exports = router;