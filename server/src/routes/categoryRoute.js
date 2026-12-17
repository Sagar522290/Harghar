const express = require("express");
const { getCategory, listCategories } = require("../controllers/categoryController");

const router = express.Router();

router.get("/", listCategories);
router.get("/:idOrSlug", getCategory);

module.exports = router;