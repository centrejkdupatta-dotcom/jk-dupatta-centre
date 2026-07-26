const categoryRoutes = require("./routes/categoryRoutes");
const subCategoryRoutes = require("./routes/subCategoryRoutes");
const productRoutes = require("./routes/productRoutes");
const colorRoutes = require("./routes/colorRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const bannerRoutes = require("./routes/bannerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/banner", bannerRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/sub-category", subCategoryRoutes);
app.use("/api/product", productRoutes);
app.use("/api/color", colorRoutes);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
app.get("/upload-test", (req, res) => {
  res.send(`
    <form action="/api/banner/test-upload" method="POST" enctype="multipart/form-data">
      <input type="file" name="banner" />
      <button type="submit">Upload</button>
    </form>
  `);
});
app.get("/upload-form", (req, res) => {
  res.send(`
    <form action="/api/banner/upload" method="POST" enctype="multipart/form-data">
      <input type="file" name="banner" />
      <button type="submit">Upload Banner</button>
    </form>
  `);
});