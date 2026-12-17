import { Router } from "express";
const { adminLogin } = require("../controllers/userController.js");

const router = Router();

router.post("/login", adminLogin);

export default router;
