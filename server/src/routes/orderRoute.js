const express = require("express");
const {
  createOrder,
  getOrder,
  listOrders,
  listAdminOrders,
  updateAdminOrder,
  listReturnRequests,
  updateReturnRequest,
} = require("../controllers/orderController");
const { requireAuth, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", requireAuth, listOrders);
router.post("/", requireAuth, createOrder);
router.get("/admin/all", requireAdmin, listAdminOrders);
router.get("/admin/returns", requireAdmin, listReturnRequests);
router.patch("/admin/:orderId/return", requireAdmin, updateReturnRequest);
router.patch("/admin/:orderId/status", requireAdmin, updateAdminOrder);
router.get("/:orderId", requireAuth, getOrder);

module.exports = router;