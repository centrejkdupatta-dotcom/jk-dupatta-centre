const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    subCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: true,
    },

    productName: {
  type: String,
  required: true,
  trim: true,
  maxlength: 150,
},

    productCode: {
  type: String,
  unique: true,
  required: true,
  trim: true,
},

    color: {
  type: String,
  required: true,
  trim: true,
  maxlength: 50,
},

    actualPrice: {
  type: Number,
  required: true,
  min: 0,
},

    sellingPrice: {
  type: Number,
  required: true,
  min: 0,
},

    shortDescription: {
  type: String,
  trim: true,
  maxlength: 150,
  default: "",
},

    fullDescription: {
  type: String,
  trim: true,
  default: "",
},

    coverImage: {
      type: String,
      default: "",
    },

    galleryImages: {
  type: [String],
  default: [],
},

    productVideo: {
  type: String,
  default: "",
},

    sortOrder: {
  type: Number,
  default: 0,
  min: 0,
},

    status: {
  type: String,
  enum: ["Active", "Inactive"],
  default: "Active",
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Product",
  productSchema
);