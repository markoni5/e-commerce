// src/pages/ShopCategory.jsx
import all_product from "../assets/all_product";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ShopCategory({ category, banner }) {
  const categoryProducts = all_product.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
  );
  const { addToCart } = useContext(CartContext);

  return (
    <div className="flex justify-center items-center bg-gray-200 min-h-screen">
      <div className="p-6 md:p-10 w-[80%] max-w-7xl">
        {/* Banner + Title */}
        <div className="mb-10">
          <img
            src={banner}
            alt={`${category} banner`}
            className="w-full h-auto object-contain rounded-2xl shadow-md"
          />

          <h2 className="text-2xl sm:text-3xl md:text-4xl text-center text-gray-900 font-extrabold mt-6 md:mt-8 tracking-wide">
            {category} Products
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Products Grid */}
        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {categoryProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 sm:h-56 md:h-60 object-cover"
                  />
                </Link>
                <div className="p-4 md:p-6 text-center">
                  <Link to={`/product/${product.id}`}>
                    <h2 className="text-base sm:text-lg font-semibold text-gray-800 hover:text-orange-600 transition">
                      {product.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-400 line-through mt-1">
                      ${product.old_price}
                    </p>
                    <p className="text-sm sm:text-lg md:text-xl font-bold text-orange-600 mt-1">
                      ${product.new_price}
                    </p>
                  </Link>

                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 sm:mt-5 cursor-pointer w-full py-2 sm:py-2.5 bg-linear-to-r from-orange-500 to-red-500 text-white font-medium rounded-xl shadow hover:opacity-90 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center mt-10">
            No products found in this category.
          </p>
        )}
      </div>
    </div>
  );
}
