const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  categoryName: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    default: "Active",
  },
});

module.exports = mongoose.model(
  "Category",
  categorySchema
);