const cloudinary = require("../config/cloudinary");
const Banner = require("../models/Banner");

const uploadBanner = async (req, res) => {
  try {
    const file = req.file;

    const result = await cloudinary.uploader.upload(
      file.path,
      {
        folder: "jk-dupatta-banners",
      }
    );

    const banner = await Banner.create({
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });

    res.status(201).json(banner);

  } catch (error) {
    console.log("UPLOAD ERROR =", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find();

    res.json(banners);

  } catch (error) {
    console.log("GET ERROR =", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteBanner = async (req, res) => {
  try {

    console.log("DELETE HIT");
    console.log("ID =", req.params.id);

    const banner = await Banner.findById(
      req.params.id
    );

    console.log("BANNER =", banner);

    if (!banner) {
      return res.status(404).json({
        message: "Banner Not Found",
      });
    }

    if (banner.publicId) {
      await cloudinary.uploader.destroy(
        banner.publicId
      );
    }

    await Banner.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Banner Deleted Successfully",
    });

  } catch (error) {

    console.log("DELETE ERROR =", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const updateBanner = async (req, res) => {
  try {

    const banner = await Banner.findById(
      req.params.id
    );

    if (!banner) {
      return res.status(404).json({
        message: "Banner Not Found",
      });
    }

    if (banner.publicId) {
      await cloudinary.uploader.destroy(
        banner.publicId
      );
    }

    const result = await cloudinary.uploader.upload(
      req.file.path,
      {
        folder: "jk-dupatta-banners",
      }
    );

    banner.imageUrl = result.secure_url;
    banner.publicId = result.public_id;

    await banner.save();

    res.json({
      message: "Banner Updated Successfully",
      banner,
    });

  } catch (error) {

    console.log("UPDATE ERROR =", error);

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  uploadBanner,
  getBanners,
  deleteBanner,
  updateBanner,
};