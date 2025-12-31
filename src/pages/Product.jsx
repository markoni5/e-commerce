import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import productsData from "../assets/all_product";
import relatedProduct from "../assets/data";
import { Link } from "react-router-dom";

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  // Find product by id
  const product = productsData.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="p-8 text-center text-red-500">Product not found</div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 text-black p-8 flex justify-center flex-col items-center">
      <div className="bg-white rounded-2xl shadow-lg max-w-5xl w-full p-10 flex flex-col md:flex-row gap-10">
        {/* Product Images Section */}
        <div className="flex md:w-1/2 gap-4">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            <img
              src={product.image}
              className={`w-20 h-20 object-cover rounded-md  cursor-pointer border-2 transition 
                `}
            />

            <img
              src={product.image}
              className={`w-20 h-20 object-cover rounded-md  cursor-pointer border-2 transition 
                `}
            />

            <img
              src={product.image}
              className={`w-20 h-20 object-cover rounded-md  cursor-pointer border-2 transition 
                `}
            />

            <img
              src={product.image}
              className={`w-20 h-20 object-cover rounded-md  cursor-pointer border-2 transition 
                `}
            />
          </div>

          {/* Main Image */}
          <img
            src={product.image}
            alt={product.name}
            className="flex-1 h-96 object-cover rounded-xl shadow-md hover:scale-105 transition"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl font-extrabold bg-linear-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">
            {product.name}
          </h2>

          {/* Price */}
          <div>
            <p className="text-gray-500 line-through">
              Old Price: ${product.old_price}
            </p>
            <p className="text-orange-500 text-2xl font-bold">
              Now: ${product.new_price}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-500">
            Crafted from 100% genuine leather, this jacket combines durability
            with modern style. Perfect for casual wear or a night out, it offers
            comfort, warmth, and timeless fashion.
          </p>

          {/* Specifications */}
          <div className="bg-black/40 rounded-lg p-4 space-y-2">
            <h3 className="text-lg font-semibold text-orange-600">
              Specifications
            </h3>
            <ul className="list-disc list-inside text-gray-100 space-y-1">
              <li>Material: Genuine Leather</li>
              <li>Color: Black</li>
              <li>Sizes: S, M, L, XL</li>
              <li>Care: Dry Clean Only</li>
            </ul>
          </div>

          {/* Shipping Info */}
          <div className="bg-black/40 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-orange-600">Shipping</h3>
            <p className="text-gray-100">
              Free worldwide shipping. Estimated delivery: 5–7 business days.
            </p>
          </div>

          {/* Reviews */}
          <div className="bg-black/40 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-orange-600">
              Customer Reviews
            </h3>
            <p className="text-gray-100 italic">⭐️⭐️⭐️⭐️☆ (4.5/5)</p>
            <p className="text-gray-100 mt-2">
              “Amazing quality and fits perfectly. Worth every penny!”
            </p>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition transform hover:scale-105 hover:shadow-lg hover:shadow-orange-600/40"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12 max-w-5xl w-full">
        <div className="flex justify-center items-center flex-col w-fit">
          <h3 className="text-2xl font-bold text-gray-900">Related Products</h3>
          <div className="w-24 h-1 bg-orange-500 mb-8 mt-2 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {relatedProduct.map((related) => {
            return (
              <Link
                key={related.id}
                to={`/product/${related.id}`} // navigate to product page
                className="bg-white rounded-lg p-4 text-center hover:scale-105 transition cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <img
                  src={related.image}
                  alt={related.name}
                  className="h-40 w-full object-cover rounded-md"
                />
                <h4 className="mt-2 font-semibold">{related.name}</h4>
                <p className="text-gray-500">Old Price: ${related.old_price}</p>
                <p className="text-orange-500">Now: ${related.new_price}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
