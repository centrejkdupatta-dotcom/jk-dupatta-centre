const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");

// ==============================
// Generate Product Code
// ==============================

const generateProductCode = async () => {
  const lastProduct = await Product.findOne().sort({
  productCode: -1,
});

  if (!lastProduct) {
    return "JKD-0001";
  }

  const lastNumber = parseInt(
    lastProduct.productCode.split("-")[1]
  );

  const nextNumber = lastNumber + 1;

  return `JKD-${String(nextNumber).padStart(4, "0")}`;
};

// ==============================
// Upload Image To Cloudinary
// ==============================

const uploadImage = async (filePath) => {

  const result = await cloudinary.uploader.upload(
    filePath,
    {
      folder: "product-images",
      resource_type: "image",
    }
  );

  fs.unlinkSync(filePath);

  return result.secure_url;

};

// ==============================
// Upload Video To Cloudinary
// ==============================

const uploadVideo = async (filePath) => {

  const result = await cloudinary.uploader.upload(
    filePath,
    {
      folder: "product-videos",
      resource_type: "video",
    }
  );

  fs.unlinkSync(filePath);

  return result.secure_url;

};

// ==============================
// Delete Cloudinary File
// ==============================

const deleteCloudinaryFile = async (url, resourceType = "image") => {

  if (!url) return;

  try {

    const parts = url.split("/upload/")[1].split("/");

    const fileWithExtension = parts.pop();

    const publicId =
      [...parts, fileWithExtension.split(".")[0]].join("/");

    await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });

  } catch (error) {

    console.log(error.message);

  }

};

// =======================================
// Add Product
// =======================================

const addProduct = async (req, res) => {

  try {

    const {
      categoryId,
      subCategoryId,
      productName,
      color,
      actualPrice,
      sellingPrice,
      shortDescription,
      fullDescription,
      sortOrder,
      status,
    } = req.body;

    // ----------------------------
    // Required Validation
    // ----------------------------

    if (
      !categoryId ||
      !subCategoryId ||
      !productName ||
      !color ||
      !actualPrice ||
      !sellingPrice
    ) {

      return res.status(400).json({
        message: "Please fill all required fields.",
      });

    }

    // ----------------------------
    // Price Validation
    // ----------------------------

    if (
      Number(sellingPrice) >
      Number(actualPrice)
    ) {

      return res.status(400).json({
        message:
          "Selling Price cannot be greater than Actual Price.",
      });

    }

    // ----------------------------
    // Duplicate Validation
    // ----------------------------

    const duplicate = await Product.findOne({
  productName: {
    $regex: new RegExp(
      `^${productName.trim()}$`,
      "i"
    ),
  },
  color: {
    $regex: new RegExp(
      `^${color.trim()}$`,
      "i"
    ),
  },
});

    if (duplicate) {

      return res.status(400).json({
        message:
          "Same Product with same Color already exists.",
      });

    }

    // ----------------------------
    // Cover Image Required
    // ----------------------------

    if (
      !req.files ||
      !req.files.coverImage
    ) {

      return res.status(400).json({
        message:
          "Cover Image is required.",
      });

    }

    // ----------------------------
    // Upload Cover Image
    // ----------------------------

    const coverImage =
      await uploadImage(
        req.files.coverImage[0].path
      );

    // ----------------------------
    // Upload Gallery Images
    // ----------------------------

    let galleryImages = [];

    if (
      req.files.galleryImages &&
      req.files.galleryImages.length
    ) {

      for (const image of req.files.galleryImages) {

        const url =
          await uploadImage(image.path);

        galleryImages.push(url);

      }

    }

    // ----------------------------
    // Upload Product Video
    // ----------------------------

    let productVideo = "";

    if (
      req.files.productVideo &&
      req.files.productVideo.length
    ) {

      productVideo =
        await uploadVideo(
          req.files.productVideo[0].path
        );

    }

    // ----------------------------
    // Generate Product Code
    // ----------------------------

    const productCode =
      await generateProductCode();

    // ----------------------------
    // Save Product
    // ----------------------------

    const product =
      await Product.create({

        categoryId,

        subCategoryId,

        productName:
          productName.trim(),

        productCode,

        color:
          color.trim(),

        actualPrice,

        sellingPrice,

        shortDescription:
          shortDescription?.trim(),

        fullDescription:
          fullDescription?.trim(),

        coverImage,

        galleryImages,

        productVideo,

        sortOrder:
  Number(sortOrder) || 0,

        status: status || "Active",

      });

    res.status(201).json({
      message:
        "Product Added Successfully",
      product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }

};

// =======================================
// Get Products
// =======================================

const getProducts = async (req, res) => {

  try {

    const products = await Product.find()

      .populate("categoryId")

      .populate("subCategoryId")

      .sort({
        sortOrder: 1,
        createdAt: -1,
      });

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// =======================================
// Update Product
// =======================================

const updateProduct = async (req, res) => {

  try {

    const product =
      await Product.findById(req.params.id);

    if (!product) {

      return res.status(404).json({
        message: "Product Not Found",
      });

    }

    const {

      categoryId,

      subCategoryId,

      productName,

      color,

      actualPrice,

      sellingPrice,

      shortDescription,

      fullDescription,

      sortOrder,

      status,

    } = req.body;

    // --------------------------
    // Price Validation
    // --------------------------

    if (
      Number(sellingPrice) >
      Number(actualPrice)
    ) {

      return res.status(400).json({
        message:
          "Selling Price cannot be greater than Actual Price.",
      });

    }

    // --------------------------
    // Duplicate Check
    // --------------------------

    const duplicate =
      await Product.findOne({

        _id: {
          $ne: req.params.id,
        },

        productName: {
  $regex: new RegExp(
    `^${productName.trim()}$`,
    "i"
  ),
},

color: {
  $regex: new RegExp(
    `^${color.trim()}$`,
    "i"
  ),
},

      });

    if (duplicate) {

      return res.status(400).json({
        message:
          "Same Product with same Color already exists.",
      });

    }

    // --------------------------
    // Replace Cover Image
    // --------------------------

    if (
      req.files &&
      req.files.coverImage
    ) {

      await deleteCloudinaryFile(
        product.coverImage,
        "image"
      );

      product.coverImage =
        await uploadImage(
          req.files.coverImage[0].path
        );

    }

    // --------------------------
    // Replace Gallery Images
    // --------------------------

    if (
      req.files &&
      req.files.galleryImages &&
      req.files.galleryImages.length
    ) {

      if (
  product.galleryImages &&
  product.galleryImages.length
) {

  for (const image of product.galleryImages) {

    await deleteCloudinaryFile(
      image,
      "image"
    );

  }

}

let gallery = [];

for (const image of req.files.galleryImages) {

  const url = await uploadImage(image.path);

  gallery.push(url);

}

product.galleryImages = gallery;

      let gallery = [];

      for (const image of req.files.galleryImages) {

        const url =
          await uploadImage(
            image.path
          );

        gallery.push(url);

      }

      product.galleryImages = gallery;

    }

    // --------------------------
    // Replace Video
    // --------------------------

    if (
      req.files &&
      req.files.productVideo
    ) {

      await deleteCloudinaryFile(
        product.productVideo,
        "video"
      );

      product.productVideo =
        await uploadVideo(
          req.files.productVideo[0].path
        );

    }

    product.categoryId =
      categoryId;

    product.subCategoryId =
      subCategoryId;

    product.productName =
      productName.trim();

    product.color =
      color.trim();

    product.actualPrice =
      actualPrice;

    product.sellingPrice =
      sellingPrice;

    product.shortDescription =
      shortDescription?.trim();

    product.fullDescription =
      fullDescription?.trim();

    product.sortOrder =
  Number(sortOrder) || 0;

    product.status =
      status || "Active";

    await product.save();

    res.json({
      message:
        "Product Updated Successfully",
      product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }

};

// =======================================
// Delete Product
// =======================================

const deleteProduct = async (req, res) => {

  try {

    const product =
      await Product.findById(req.params.id);

    if (!product) {

      return res.status(404).json({
        message:
          "Product Not Found",
      });

    }

    // Delete Cover

    await deleteCloudinaryFile(
      product.coverImage,
      "image"
    );

    // Delete Gallery

    for (const image of product.galleryImages) {

      await deleteCloudinaryFile(
        image,
        "image"
      );

    }

    // Delete Video

    await deleteCloudinaryFile(
      product.productVideo,
      "video"
    );

    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Product Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }

};
module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};