import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function SubCategoryProducts() {

  const { slug } = useParams();

const [subCategory, setSubCategory] = useState(null);
const [loading, setLoading] = useState(true);
const [products, setProducts] = useState([]);

const [productLoading, setProductLoading] = useState(true);

useEffect(() => {

  fetchSubCategory();

}, [slug]);

useEffect(() => {

  if (subCategory) {

    fetchProducts();

  }

}, [subCategory]);

const fetchSubCategory = async () => {
  try {

    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/sub-category"
    );

    const data = await response.json();

    const found = data.find(
  (item) =>
    item.subCategoryName
      .toLowerCase()
      .replace(/\s+/g, "-") === slug &&
    item.status === "Active"
);

    setSubCategory(found || null);

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);

  }
};

const fetchProducts = async () => {

  try {

    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/product"
    );

    const data = await response.json();

    const filteredProducts = data.filter((item) => {

      return (

        item.status === "Active" &&

        item.subCategoryId?._id === subCategory._id

      );

    });

    setProducts(filteredProducts);

  } catch (error) {

    console.log(error);

  } finally {

    setProductLoading(false);

  }

};

  if (loading) {
  return (
    <div className="text-center py-20">
      Loading...
    </div>
  );
}

if (!subCategory) {
  return (
    <>
      <TopBar />
      <Header />

      <div className="max-w-7xl mx-auto py-24 text-center">
        <h1 className="text-5xl font-bold">404</h1>

        <p className="mt-4 text-xl">
          Sub Category Not Found
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-[#6e4352] text-white px-6 py-3 rounded"
        >
          Back To Home
        </Link>
      </div>

      <Footer />
    </>
  );
}

  return (
    <>
      <TopBar />

      <Header />

      <section className="py-12 md:py-16">

        <div className="max-w-7xl mx-auto px-4 md:px-6">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#6e4352] mb-6"
          >
            ← Back
          </Link>

          <h1 className="text-3xl font-serif text-center mb-10 capitalize">
            {subCategory.subCategoryName}
          </h1>

          {productLoading ? (

  <div className="text-center py-20">
    Loading Products...
  </div>

) : products.length === 0 ? (

  <div className="text-center py-20">

    <h2 className="text-2xl font-semibold">
      No Products Available
    </h2>

    <p className="mt-4 text-gray-500">
      Products will appear here soon.
    </p>

  </div>

) : (

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

    {products.map((item) => (

      <Link
        key={item._id}
        to={`/product/${item._id}`}
        className="group"
      >

        <div className="border rounded-lg overflow-hidden hover:shadow-lg transition">

          <img
            src={item.coverImage}
            alt={item.productName}
            className="w-full h-72 object-cover"
          />

          <div className="p-4">

            <h3 className="font-medium text-lg">
              {item.productName}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {item.color}
            </p>

            <div className="mt-3 flex items-center gap-2">

              <span className="text-[#6e4352] font-semibold">
                ₹{item.sellingPrice}
              </span>

              <span className="text-gray-400 line-through text-sm">
                ₹{item.actualPrice}
              </span>

            </div>

          </div>

        </div>

      </Link>

    ))}

  </div>

)}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default SubCategoryProducts;