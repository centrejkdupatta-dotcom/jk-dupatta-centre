const express = require("express");

const {
  addColor,
  getColors,
  updateColor,
  deleteColor,
} = require("../controllers/colorController");

const router = express.Router();

router.post("/", addColor);

router.get("/", getColors);

router.put("/:id", updateColor);

router.delete("/:id", deleteColor);

module.exports = router;