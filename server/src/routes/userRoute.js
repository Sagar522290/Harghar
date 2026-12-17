const express = require("express");
const { getCurrentUser, listAdminCustomers, login, register } = require("../controllers/userController");
const { requireAdmin, requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/admin/all", requireAdmin, listAdminCustomers);
router.get("/me", requireAuth, getCurrentUser);

module.exports = router;