const multer = require("multer");
const express = require("express");

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",

  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB
  },

  fileFilter: (req, file, cb) => {

    // Cover & Gallery Images
    if (
      file.fieldname === "coverImage" ||
      file.fieldname === "galleryImages"
    ) {

      const allowedImages = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (!allowedImages.includes(file.mimetype)) {
        return cb(
          new Error(
            "Only JPG, JPEG, PNG & WEBP images are allowed."
          )
        );
      }

    }

    // Product Video
    if (file.fieldname === "productVideo") {

      const allowedVideos = [
        "video/mp4",
        "video/quicktime", // MOV
        "video/webm",
      ];

      if (!allowedVideos.includes(file.mimetype)) {
        return cb(
          new Error(
            "Only MP4, MOV & WEBM videos are allowed."
          )
        );
      }

    }

    cb(null, true);

  },

});

router.post(
  "/",
  upload.fields([
    {
      name: "coverImage",
      maxCount: 1,
    },
    {
      name: "galleryImages",
      maxCount: 10,
    },
    {
    name: "productVideo",
    maxCount: 1,
  },
  ]),
  addProduct
);

router.get("/", getProducts);

router.put(
  "/:id",
  upload.fields([
    {
      name: "coverImage",
      maxCount: 1,
    },
    {
      name: "galleryImages",
      maxCount: 10,
    },
    {
    name: "productVideo",
    maxCount: 1,
  },
  ]),
  updateProduct
);

router.delete("/:id", deleteProduct);

module.exports = router;