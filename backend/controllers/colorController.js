const Color = require("../models/Color");

const addColor = async (req, res) => {
  try {

    const color = await Color.create({
      colorName: req.body.colorName,
      colorCode: req.body.colorCode,
      status: req.body.status,
    });

    res.status(201).json(color);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const getColors = async (req, res) => {
  try {

    const colors = await Color.find();

    res.json(colors);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const updateColor = async (req, res) => {
  try {

    const color = await Color.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(color);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const deleteColor = async (req, res) => {
  try {

    await Color.findByIdAndDelete(req.params.id);

    res.json({
      message: "Color Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  addColor,
  getColors,
  updateColor,
  deleteColor,
};