import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";



function AdminDashboard() {

  const [bannerFile, setBannerFile] = useState(null);
  const [bannerMessage, setBannerMessage] = useState("");
  const [banners, setBanners] = useState([]);
  const [editBannerId, setEditBannerId] = useState(null);

    const [topBarText, setTopBarText] = useState(
  localStorage.getItem("topBarText") ||
  "Free Shipping on Orders Above ₹999"
);

const [successMessage, setSuccessMessage] = useState("");

const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

const [categories, setCategories] = useState([]);
const [categoryName, setCategoryName] = useState("");
const [categoryStatus, setCategoryStatus] = useState("Active");
const [editId, setEditId] = useState(null);
const [subCategories, setSubCategories] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("");
const [subCategoryName, setSubCategoryName] = useState("");
const [subCategoryStatus, setSubCategoryStatus] = useState("Active");
const [editSubCategoryId, setEditSubCategoryId] = useState(null);
const [productName, setProductName] = useState("");
const [productCategory, setProductCategory] = useState("");
const [productSubCategory, setProductSubCategory] = useState("");
const [productColor, setProductColor] = useState("");
const [actualPrice, setActualPrice] = useState("");
const [sellingPrice, setSellingPrice] = useState("");
const [shortDescription, setShortDescription] = useState("");
const [fullDescription, setFullDescription] = useState("");
const [productStatus, setProductStatus] = useState("Active");

const [products, setProducts] = useState([]);
const [editProductId, setEditProductId] = useState(null);
const [coverImage, setCoverImage] = useState(null);

const [galleryImages, setGalleryImages] = useState([]);

const [productVideo, setProductVideo] = useState(null);

const [sortOrder, setSortOrder] = useState(0);

const [colors, setColors] = useState([]);
const [colorName, setColorName] = useState("");
const [colorCode, setColorCode] = useState("#000000");
const [colorStatus, setColorStatus] = useState("Active");
const [editColorId, setEditColorId] = useState(null);

    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("dashboard");
    const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin");
    };
   const saveTopBarText = () => {
  localStorage.setItem("topBarText", topBarText);

  setSuccessMessage("✅ Top Bar Updated Successfully");

  setTimeout(() => {
    setSuccessMessage("");
  }, 3000);
};

const fetchBanners = async () => {
  try {
    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/banner"
    );

    const data = await response.json();

    setBanners(data);

  } catch (error) {
    console.log(error);
  }
};

const deleteBanner = async (id) => {
  try {

    await fetch(
      `https://jk-dupatta-backend.onrender.com/api/banner/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchBanners();

  } catch (error) {
    console.log(error);
  }
};

const uploadBanner = async () => {
  if (!bannerFile) {
    alert("Please Select Banner");
    return;
  }

  const formData = new FormData();
  formData.append("banner", bannerFile);

  try {

    const url = editBannerId
      ? `https://jk-dupatta-backend.onrender.com/api/banner/${editBannerId}`
      : "https://jk-dupatta-backend.onrender.com/api/banner/upload";

    const method = editBannerId
      ? "PUT"
      : "POST";

    const response = await fetch(url, {
      method,
      body: formData,
    });

    const data = await response.json();

    setBannerMessage(
      editBannerId
        ? "✅ Banner Updated Successfully"
        : "✅ Banner Uploaded Successfully"
    );

    setEditBannerId(null);
    setBannerFile(null);

    fetchBanners();

    console.log(data);

  } catch (error) {

    console.log(error);

    setBannerMessage(
      editBannerId
        ? "❌ Update Failed"
        : "❌ Upload Failed"
    );
  }
};

const fetchCategories = async () => {
  try {
    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/category"
    );

    const data = await response.json();

    setCategories(data);

  } catch (error) {
    console.log(error);
  }
};

const saveCategory = async () => {
  try {

    const url = editId
      ? `https://jk-dupatta-backend.onrender.com/api/category/${editId}`
      : "https://jk-dupatta-backend.onrender.com/api/category";

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        categoryName,
        status: categoryStatus,
      }),
    });

    setCategoryName("");
    setCategoryStatus("Active");
    setEditId(null);

    fetchCategories();

  } catch (error) {
    console.log(error);
  }
};

const deleteCategory = async (id) => {
  try {

    await fetch(
      `https://jk-dupatta-backend.onrender.com/api/category/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchCategories();

  } catch (error) {
    console.log(error);
  }
};

const editBanner = (banner) => {
  setEditBannerId(banner._id);

  setBannerMessage(
    "Select New Banner Image & Click Update Banner"
  );
};

const editCategory = (item) => {
  setEditId(item._id);
  setCategoryName(item.categoryName);
  setCategoryStatus(item.status);
};

const fetchSubCategories = async () => {
  try {

    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/sub-category"
    );

    const data = await response.json();

    setSubCategories(data);

  } catch (error) {
    console.log(error);
  }
};

const saveSubCategory = async () => {
  try {

    const url = editSubCategoryId
      ? `https://jk-dupatta-backend.onrender.com/api/sub-category/${editSubCategoryId}`
      : "https://jk-dupatta-backend.onrender.com/api/sub-category";

    const method = editSubCategoryId
      ? "PUT"
      : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        categoryId: selectedCategory,
        subCategoryName,
        status: subCategoryStatus,
      }),
    });

    setSelectedCategory("");
    setSubCategoryName("");
    setSubCategoryStatus("Active");
    setEditSubCategoryId(null);

    fetchSubCategories();

  } catch (error) {
    console.log(error);
  }
};

const editSubCategory = (item) => {
  setEditSubCategoryId(item._id);
  setSelectedCategory(item.categoryId._id);
  setSubCategoryName(item.subCategoryName);
  setSubCategoryStatus(item.status);
};

const deleteSubCategory = async (id) => {
  try {

    await fetch(
      `https://jk-dupatta-backend.onrender.com/api/sub-category/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchSubCategories();

  } catch (error) {
    console.log(error);
  }
};

  const fetchProducts = async () => {
  try {

    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/product"
    );

    const data = await response.json();

    setProducts(data);

  } catch (error) {

    console.log(error);

  }
};

const saveProduct = async () => {
  try {

    const url = editProductId
      ? `https://jk-dupatta-backend.onrender.com/api/product/${editProductId}`
      : "https://jk-dupatta-backend.onrender.com/api/product";

    const method = editProductId ? "PUT" : "POST";

    const formData = new FormData();

    formData.append("categoryId", productCategory);
    formData.append("subCategoryId", productSubCategory);
    formData.append("productName", productName);
    formData.append("color", productColor);
    formData.append("actualPrice", actualPrice);
    formData.append("sellingPrice", sellingPrice);
    formData.append("shortDescription", shortDescription);
    formData.append("fullDescription", fullDescription);
    formData.append("sortOrder", sortOrder);
    formData.append("status", productStatus);

    if (coverImage) {
      formData.append("coverImage", coverImage);
    }

    galleryImages.forEach((image) => {
      formData.append("galleryImages", image);
    });

    if (productVideo) {
      formData.append("productVideo", productVideo);
    }

    const response = await fetch(url, {
      method,
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setProductCategory("");
    setProductSubCategory("");
    setProductName("");
    setProductColor("");
    setActualPrice("");
    setSellingPrice("");
    setShortDescription("");
    setFullDescription("");
    setCoverImage(null);
    setGalleryImages([]);
    setProductVideo(null);
    setSortOrder(0);
    setProductStatus("Active");
    setEditProductId(null);

    fetchProducts();

  } catch (error) {
    console.log(error);
  }
};

const editProduct = (item) => {

  setEditProductId(item._id);

  setProductCategory(item.categoryId?._id || "");

  setProductSubCategory(item.subCategoryId?._id || "");

  setProductName(item.productName);

  setProductColor(item.color);

  setActualPrice(item.actualPrice);

  setSellingPrice(item.sellingPrice);

  setShortDescription(item.shortDescription);

  setFullDescription(item.fullDescription);

  setSortOrder(item.sortOrder);

  setProductStatus(item.status);

};

const deleteProduct = async (id) => {

  if (!window.confirm("Delete this product?")) {
    return;
  }

  try {

    await fetch(
      `https://jk-dupatta-backend.onrender.com/api/product/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchProducts();

  } catch (error) {

    console.log(error);

  }

};

const fetchColors = async () => {
  try {
    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/color"
    );

    const data = await response.json();

    setColors(data);

  } catch (error) {
    console.log(error);
  }
};

const handleColorChange = async (e) => {
  const hex = e.target.value;

  setColorCode(hex);

  try {
    const response = await fetch(
      `https://api.color.pizza/v1/?values=${hex.replace("#", "")}`
    );

    const data = await response.json();

    if (data.colors && data.colors.length > 0) {
      let name = data.colors[0].name;

      // First Letter Capital
      name = name
        .split(" ")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase()
        )
        .join(" ");

      setColorName(name);
    }
  } catch (error) {
    console.log(error);
  }
};

const saveColor = async () => {
  try {

    const url = editColorId
      ? `https://jk-dupatta-backend.onrender.com/api/color/${editColorId}`
      : "https://jk-dupatta-backend.onrender.com/api/color";

    const method = editColorId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        colorName,
        colorCode,
        status: colorStatus,
      }),
    });

    setColorName("");
    setColorCode("#000000");
    setColorStatus("Active");
    setEditColorId(null);

    fetchColors();

  } catch (error) {
    console.log(error);
  }
};

const editColor = (item) => {
  setEditColorId(item._id);
  setColorName(item.colorName);
  setColorCode(item.colorCode);
  setColorStatus(item.status);
};

const deleteColor = async (id) => {
  try {

    await fetch(
      `https://jk-dupatta-backend.onrender.com/api/color/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchColors();

  } catch (error) {
    console.log(error);
  }
};

    useEffect(() => {

  const isLoggedIn =
    localStorage.getItem("adminLoggedIn");

  if (!isLoggedIn) {
    navigate("/admin");
  }

  fetchBanners();
  fetchCategories();
  fetchSubCategories();
  fetchProducts();
  fetchColors();

}, []);



  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      <div className="w-full md:w-64 bg-[#6e4352] text-white p-6">

        <h2 className="text-2xl font-bold mb-8">
          Admin Panel
        </h2>

        <ul className="space-y-4">

  <li
    className="cursor-pointer"
    onClick={() => setActiveTab("settings")}
  >
    Website Settings
  </li>

  <li
    className="cursor-pointer"
    onClick={() => setActiveTab("banners")}
  >
    Hero Banners
  </li>

  <li>

    <div
      className="cursor-pointer flex justify-between items-center"
      onClick={() =>
        setCategoryMenuOpen(!categoryMenuOpen)
      }
    >
      <span>Categories</span>

      <span>
        {categoryMenuOpen ? "▲" : "▼"}
      </span>

    </div>

    {categoryMenuOpen && (

      <ul className="ml-4 mt-3 space-y-3 text-sm">

        <li
          className="cursor-pointer"
          onClick={() =>
            setActiveTab("category-master")
          }
        >
          Category Master
        </li>

        <li
          className="cursor-pointer"
          onClick={() =>
            setActiveTab("sub-category")
          }
        >
          Sub Category
        </li>

        <li
          className="cursor-pointer"
          onClick={() =>
            setActiveTab("products")
          }
        >
          Products
        </li>

        <li
          className="cursor-pointer"
          onClick={() =>
            setActiveTab("color-mapping")
          }
        >
          Color Mapping
        </li>

      </ul>

    )}

  </li>

</ul>
<button
  onClick={handleLogout}
  className="mt-8 w-full bg-white text-[#6e4352] font-medium py-2 rounded"
>
  Logout
</button>

      </div>

      <div className="flex-1 p-4 md:p-10">

        {activeTab === "dashboard" && (
  <h1 className="text-3xl font-bold">
    Welcome to Admin Panel
  </h1>
)}

{activeTab === "settings" && (
  <div>

    <h1 className="text-3xl font-bold mb-6">
      Website Settings
    </h1>

    <label className="block mb-2 font-medium">
      Top Bar Text
    </label>

    <input
      type="text"
      value={topBarText}
      onChange={(e) =>
        setTopBarText(e.target.value)
      }
      className="w-full border p-3 rounded"
    />

    <button
      onClick={saveTopBarText}
      className="mt-4 bg-[#6e4352] text-white px-6 py-3 rounded"
    >
      Save Changes
    </button>
    {successMessage && (
  <p className="mt-4 text-green-600 font-medium">
    {successMessage}
  </p>
)}

  </div>
)}

{activeTab === "banners" && (
  <div>

    <h1 className="text-3xl font-bold mb-6">
      Hero Banners
    </h1>

    <input
      type="file"
      onChange={(e) =>
        setBannerFile(e.target.files[0])
      }
      className="mb-4"
    />

    <br />

    <button
      onClick={uploadBanner}
      className="bg-[#6e4352] text-white px-6 py-3 rounded"
    >
      {editBannerId
  ? "Update Banner"
  : "Upload Banner"}
    </button>

    {bannerMessage && (
      <p className="mt-4 text-green-600">
        {bannerMessage}
      </p>
    )}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

  {banners.map((banner) => (
    <div
      key={banner._id}
      className="border rounded p-3"
    >

      <img
        src={banner.imageUrl}
        alt="Banner"
        className="w-full h-40 object-cover rounded"
      />

      <button
      onClick={() => editBanner(banner)}
      className="mt-3 mr-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
      Edit Banner
      </button>

      <button
        onClick={() => deleteBanner(banner._id)}
        className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
      >
        Delete Banner
      </button>

    </div>
  ))}

</div>

  </div>
)}

{activeTab === "category-master" && (
  <div>

    <h1 className="text-3xl font-bold mb-6">
      Category Master
    </h1>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Category Name"
        value={categoryName}
        onChange={(e) =>
          setCategoryName(e.target.value)
        }
        className="border p-3 rounded"
      />

      <select
        value={categoryStatus}
        onChange={(e) =>
          setCategoryStatus(e.target.value)
        }
        className="border p-3 rounded"
      >
        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>

      </select>

    </div>

    <button
      onClick={saveCategory}
      className="mt-4 bg-[#6e4352] text-white px-6 py-3 rounded"
    >
      {editId ? "Update Category" : "Add Category"}
    </button>

    <div className="mt-8 overflow-x-auto">

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-100">

            <th className="border p-3">
              Category Name
            </th>

            <th className="border p-3">
              Status
            </th>

            <th className="border p-3">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {categories.map((item) => (

            <tr key={item._id}>

              <td className="border p-3">
                {item.categoryName}
              </td>

              <td className="border p-3">
                {item.status}
              </td>

              <td className="border p-3 space-x-2">

                <button
onClick={() => editCategory(item)}
className="bg-blue-500 text-white px-3 py-1 rounded"
>
Edit
</button>

                <button
                  onClick={() =>
                    deleteCategory(item._id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}

{activeTab === "sub-category" && (
  <div>

    <h1 className="text-3xl font-bold mb-6">
      Sub Category Master
    </h1>

    <div className="grid md:grid-cols-3 gap-4">

      <select
        value={selectedCategory}
        onChange={(e) =>
          setSelectedCategory(e.target.value)
        }
        className="border p-3 rounded"
      >
        <option value="">
          Select Category
        </option>

        {categories
          .filter(
            (item) => item.status === "Active"
          )
          .map((item) => (
            <option
              key={item._id}
              value={item._id}
            >
              {item.categoryName}
            </option>
          ))}
      </select>

      <input
        type="text"
        placeholder="Sub Category Name"
        value={subCategoryName}
        onChange={(e) =>
          setSubCategoryName(e.target.value)
        }
        className="border p-3 rounded"
      />

      <select
        value={subCategoryStatus}
        onChange={(e) =>
          setSubCategoryStatus(e.target.value)
        }
        className="border p-3 rounded"
      >
        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>

      </select>

    </div>

    <button
      onClick={saveSubCategory}
      className="mt-4 bg-[#6e4352] text-white px-6 py-3 rounded"
    >
      {editSubCategoryId
        ? "Update Sub Category"
        : "Add Sub Category"}
    </button>

    <div className="mt-8 overflow-x-auto">

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-100">

            <th className="border p-3">
              Category
            </th>

            <th className="border p-3">
              Sub Category
            </th>

            <th className="border p-3">
              Status
            </th>

            <th className="border p-3">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {subCategories.map((item) => (

            <tr key={item._id}>

              <td className="border p-3">
                {item.categoryId?.categoryName}
              </td>

              <td className="border p-3">
                {item.subCategoryName}
              </td>

              <td className="border p-3">
                {item.status}
              </td>

              <td className="border p-3 space-x-2">

                <button
                  onClick={() =>
                    editSubCategory(item)
                  }
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteSubCategory(item._id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}

{activeTab === "products" && (

<div>

<h1 className="text-3xl font-bold mb-6">
Product Master
</h1>

<div className="grid md:grid-cols-2 gap-4">

<select
value={productCategory}
onChange={(e)=>setProductCategory(e.target.value)}
className="border p-3 rounded"
>
<option value="">Select Category</option>

{categories
.filter(item=>item.status==="Active")
.map(item=>(
<option
key={item._id}
value={item._id}
>
{item.categoryName}
</option>
))}
</select>

<select
value={productSubCategory}
onChange={(e)=>setProductSubCategory(e.target.value)}
className="border p-3 rounded"
>
<option value="">
Select Sub Category
</option>

{subCategories
.filter(sub=>
sub.status==="Active" &&
sub.categoryId?._id===productCategory
)
.map(sub=>(
<option
key={sub._id}
value={sub._id}
>
{sub.subCategoryName}
</option>
))}
</select>

<input
type="text"
placeholder="Product Name"
value={productName}
onChange={(e)=>setProductName(e.target.value)}
className="border p-3 rounded"
/>

<input
type="text"
placeholder="Color"
value={productColor}
onChange={(e)=>setProductColor(e.target.value)}
className="border p-3 rounded"
/>

<input
type="number"
placeholder="Actual Price"
value={actualPrice}
onChange={(e)=>setActualPrice(e.target.value)}
className="border p-3 rounded"
/>

<input
type="number"
placeholder="Selling Price"
value={sellingPrice}
onChange={(e)=>setSellingPrice(e.target.value)}
className="border p-3 rounded"
/>

<select
value={productStatus}
onChange={(e)=>setProductStatus(e.target.value)}
className="border p-3 rounded"
>
<option>Active</option>
<option>Inactive</option>
</select>

</div>

<textarea
placeholder="Short Description"
value={shortDescription}
onChange={(e)=>setShortDescription(e.target.value)}
className="border p-3 rounded w-full mt-4"
/>

<textarea
placeholder="Full Description"
value={fullDescription}
onChange={(e)=>setFullDescription(e.target.value)}
className="border p-3 rounded w-full mt-4 h-32"
/>

<div className="grid md:grid-cols-2 gap-4 mt-4">

  <div>
    <label className="block mb-2 font-medium">
      Cover Image *
    </label>

    <input
      type="file"
      accept="image/*"
      onChange={(e) =>
        setCoverImage(e.target.files[0])
      }
      className="border p-3 rounded w-full"
    />
  </div>

  <div>
    <label className="block mb-2 font-medium">
      Gallery Images
    </label>

    <input
      type="file"
      accept="image/*"
      multiple
      onChange={(e) =>
        setGalleryImages([...e.target.files])
      }
      className="border p-3 rounded w-full"
    />
  </div>

</div>

<div className="grid md:grid-cols-2 gap-4 mt-4">

  <div>
    <label className="block mb-2 font-medium">
      Product Video
    </label>

    <input
      type="file"
      accept="video/mp4,video/quicktime,video/webm"
      onChange={(e) =>
        setProductVideo(e.target.files[0])
      }
      className="border p-3 rounded w-full"
    />
  </div>

  <div>
    <label className="block mb-2 font-medium">
      Sort Order
    </label>

    <input
      type="number"
      value={sortOrder}
      onChange={(e) =>
        setSortOrder(e.target.value)
      }
      className="border p-3 rounded w-full"
    />
  </div>

</div>

<button
onClick={saveProduct}
className="mt-5 bg-[#6e4352] text-white px-6 py-3 rounded"
>
{editProductId ? "Update Product" : "Add Product"}
</button>

<div className="mt-8 overflow-x-auto">

<table className="w-full border">

<thead>

<tr className="bg-gray-100">

<th className="border p-3">
  Image
</th>

<th className="border p-3">Product</th>

<th className="border p-3">Category</th>

<th className="border p-3">Sub Category</th>

<th className="border p-3">Color</th>

<th className="border p-3">Price</th>

<th className="border p-3">Status</th>

<th className="border p-3">Action</th>

</tr>

</thead>

<tbody>

{products.map((item)=>(

<tr key={item._id}>

<td className="border p-3">

  <img
    src={item.coverImage}
    alt={item.productName}
    className="w-16 h-16 object-cover rounded"
  />

</td>

<td className="border p-3">
{item.productName}
</td>

<td className="border p-3">
{item.categoryId?.categoryName}
</td>

<td className="border p-3">
{item.subCategoryId?.subCategoryName}
</td>

<td className="border p-3">
{item.color}
</td>

<td className="border p-3">
₹{item.sellingPrice}
</td>

<td className="border p-3">
{item.status}
</td>

<td className="border p-3 space-x-2">

<button
onClick={() => editProduct(item)}
className="bg-blue-500 text-white px-3 py-1 rounded"
>
Edit
</button>

<button
onClick={() => deleteProduct(item._id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)}

{activeTab === "color-mapping" && (
  <div>

    <h1 className="text-3xl font-bold mb-6">
      Color Management
    </h1>

    <div className="grid md:grid-cols-3 gap-4">

      <input
  type="text"
  placeholder="Color Name"
  value={colorName}
  onChange={(e) => setColorName(e.target.value)}
  className="border p-3 rounded"
/>

      <input
  type="color"
  value={colorCode}
  onChange={handleColorChange}
  className="border p-2 rounded h-12"
/>

      <select
        value={colorStatus}
        onChange={(e) => setColorStatus(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

    </div>

    <button
      onClick={saveColor}
      className="mt-4 bg-[#6e4352] text-white px-6 py-3 rounded"
    >
      {editColorId ? "Update Color" : "Add Color"}
    </button>

    <div className="mt-8 overflow-x-auto">

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-100">

            <th className="border p-3">Preview</th>

            <th className="border p-3">Color Name</th>

            <th className="border p-3">Color Code</th>

            <th className="border p-3">Status</th>

            <th className="border p-3">Action</th>

          </tr>

        </thead>

        <tbody>

          {colors.map((item) => (

            <tr key={item._id}>

              <td className="border p-3 text-center">

                <div
                  className="w-8 h-8 rounded border mx-auto"
                  style={{
                    backgroundColor: item.colorCode,
                  }}
                />

              </td>

              <td className="border p-3">
                {item.colorName}
              </td>

              <td className="border p-3">
                {item.colorCode}
              </td>

              <td className="border p-3">
                {item.status}
              </td>

              <td className="border p-3 space-x-2">

                <button
                  onClick={() => editColor(item)}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteColor(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}

      </div>

    </div>
  );
}

export default AdminDashboard;