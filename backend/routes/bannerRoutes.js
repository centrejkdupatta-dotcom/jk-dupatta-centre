const express = require("express");
const multer = require("multer");

const {
  uploadBanner,
  getBanners,
  deleteBanner,
  updateBanner,
} = require("../controllers/bannerController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post(
  "/upload",
  upload.single("banner"),
  uploadBanner
);

router.post("/test-upload", upload.single("banner"), (req, res) => {
  console.log("BODY =", req.body);
  console.log("FILE =", req.file);

  res.json({
    body: req.body,
    file: req.file,
  });
});

router.get("/", getBanners);

router.delete("/:id", deleteBanner);

router.put(
  "/:id",
  upload.single("banner"),
  updateBanner
);

module.exports = router;