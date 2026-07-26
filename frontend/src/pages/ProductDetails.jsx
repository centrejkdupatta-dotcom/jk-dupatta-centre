import { useState, useEffect } from "react";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useParams } from "react-router-dom";

function ProductDetails() {

  const { id } = useParams();

const [product, setProduct] = useState(null);

const [loading, setLoading] = useState(true);

  const [qty, setQty] = useState(1);

  const [liked, setLiked] = useState(false);

  const fetchProduct = async () => {

  try {

    const response = await fetch(
      "https://jk-dupatta-backend.onrender.com/api/product"
    );

    const data = await response.json();

    const found = data.find(
      (item) => item._id === id
    );

    setProduct(found || null);

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);

  }

};

  useEffect(() => {

  fetchProduct();

}, [id]);

  const handleBuyNow = () => {
  if (!product) return;

  const message = `
Hello JK Dupatta Centre,

I want to order:

Product: ${product.productName}
Color: ${product.color}
Quantity: ${qty}
`;

  window.open(
    `https://wa.me/919988358061?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

  if (loading) {

  return (
    <div className="text-center py-20">
      Loading...
    </div>
  );

}

if (!product) {

  return (
    <div className="text-center py-20">
      Product Not Found
    </div>
  );

}

  return (
    <>
    <TopBar />
    <Header />

    <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16 lg:py-20">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        {/* Image */}

        <div>
          <img
  src={product.coverImage}
  alt={product.productName}
  className="w-full rounded-2xl"
/>
        </div>

        {/* Content */}

        <div>

          <p className="text-gray-500">
            {product.categoryId?.categoryName}
          </p>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif mt-2">
            {product.productName}
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-semibold text-[#6e4352]">
            ₹{product.sellingPrice}
          </p>

          <p className="mt-6 text-gray-600">
            {product.fullDescription}
          </p>

          <p className="mt-2 text-gray-600">
            Color : {product.color}
          </p>

          {/* Quantity */}

          <div className="flex items-center gap-3 md:gap-4 mt-6 md:mt-8">

            <button
              onClick={() =>
                setQty(qty > 1 ? qty - 1 : 1)
              }
              className="border px-4 py-2"
            >
              -
            </button>

            <span>{qty}</span>

            <button
              onClick={() => setQty(qty + 1)}
              className="border px-4 py-2"
            >
              +
            </button>

          </div>

          

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            <button
  onClick={() => setLiked(!liked)}
  className="border px-8 py-4"
>
  {liked ? "❤️ Liked" : "🤍 Like"}
</button>

            <button
              onClick={handleBuyNow}
              className="bg-[#6e4352] text-white px-8 py-4"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </section>
    <Footer />
  </>
  );
}

export default ProductDetails;