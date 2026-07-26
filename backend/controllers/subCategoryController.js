const SubCategory = require("../models/SubCategory");

const addSubCategory = async (req, res) => {
  try {

    const subCategory = await SubCategory.create({
      categoryId: req.body.categoryId,
      subCategoryName: req.body.subCategoryName,
      status: req.body.status,
    });

    res.status(201).json(subCategory);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

const getSubCategories = async (req, res) => {
  try {

    const subCategories = await SubCategory
      .find()
      .populate("categoryId");

    res.json(subCategories);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const deleteSubCategory = async (req, res) => {
  try {

    await SubCategory.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Sub Category Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const updateSubCategory = async (req, res) => {
  try {

    const subCategory =
      await SubCategory.findByIdAndUpdate(
        req.params.id,
        {
          categoryId: req.body.categoryId,
          subCategoryName: req.body.subCategoryName,
          status: req.body.status,
        },
        { new: true }
      );

    res.json(subCategory);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const getSubCategoryBySlug = async (req, res) => {
  try {

    const slug = req.params.slug;

    const subCategories = await SubCategory
      .find()
      .populate("categoryId");

    const subCategory = subCategories.find(
      (item) =>
        item.subCategoryName
          .toLowerCase()
          .replace(/\s+/g, "-") === slug &&
        item.status === "Active"
    );

    if (!subCategory) {
      return res.status(404).json({
        message: "Sub Category Not Found",
      });
    }

    res.json(subCategory);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  addSubCategory,
  getSubCategories,
  getSubCategoryBySlug,
  deleteSubCategory,
  updateSubCategory,
};