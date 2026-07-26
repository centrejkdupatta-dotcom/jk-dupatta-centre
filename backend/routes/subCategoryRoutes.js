const express = require("express");

const {
  addSubCategory,
  getSubCategories,
  getSubCategoryBySlug,
  deleteSubCategory,
  updateSubCategory,
} = require("../controllers/subCategoryController");

const router = express.Router();

router.post("/", addSubCategory);

router.get("/", getSubCategories);

router.get("/slug/:slug", getSubCategoryBySlug);

router.put("/:id", updateSubCategory);

router.delete("/:id", deleteSubCategory);

module.exports = router;