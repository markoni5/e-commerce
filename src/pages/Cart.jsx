// src/pages/Cart.jsx
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  // Calculate totals
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.new_price * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gray-200 p-4 md:p-8">
      <div className="w-[80%] max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-700">
          Your Cart
        </h2>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 w-[80%] max-w-7xl mx-auto">
          {/* Cart Items Table */}
          <div className="lg:col-span-2 bg-white rounded-lg p-4 md:p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-150">
              <thead>
                <tr className="border-b border-orange-500 text-sm md:text-base">
                  <th className="p-2 md:p-3">Product</th>
                  <th className="p-2 md:p-3">Price</th>
                  <th className="p-2 md:p-3">Quantity</th>
                  <th className="p-2 md:p-3">Subtotal</th>
                  <th className="p-2 md:p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-200 hover:bg-gray-100 transition"
                  >
                    {/* Product Info */}
                    <td className="p-2 md:p-3 flex items-center gap-3 md:gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-md"
                      />
                      <Link
                        to={`/product/${item.id}`}
                        className="hover:text-orange-400 text-sm md:text-base"
                      >
                        {item.name}
                      </Link>
                    </td>

                    {/* Price */}
                    <td className="p-2 md:p-3 text-orange-500 text-sm md:text-base">
                      ${item.new_price}
                    </td>

                    {/* Quantity */}
                    <td className="p-2 md:p-3">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity || 1}
                        onChange={(e) =>
                          updateQuantity(item.id, e.target.value)
                        }
                        className="w-14 md:w-16 px-2 py-1 rounded bg-gray-300 text-center focus:outline-none text-sm md:text-base"
                      />
                    </td>

                    {/* Subtotal */}
                    <td className="p-2 md:p-3 text-sm md:text-base">
                      ${(item.new_price * (item.quantity || 1)).toFixed(2)}
                    </td>

                    {/* Remove Button */}
                    <td className="p-2 md:p-3">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 cursor-pointer px-2 md:px-3 py-1 rounded hover:text-red-500 transition text-sm md:text-base"
                      >
                        x
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sidebar Totals */}
          <div className="bg-white rounded-lg p-4 md:p-6 space-y-6">
            <h3 className="text-lg md:text-xl font-semibold">Cart Summary</h3>

            {/* Promo Code */}
            <div>
              <label className="block mb-2 text-gray-500 text-sm md:text-base">
                Promo Code
              </label>
              <div className="flex flex-col sm:flex-row">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="flex-1 lg:w-24 px-3 py-2 rounded-t sm:rounded-l bg-gray-200 text-gray-500 focus:outline-none text-sm md:text-base"
                />
                <button className="cursor-pointer bg-orange-500 px-4 py-2 rounded-b sm:rounded-r hover:bg-orange-600 transition text-sm md:text-base">
                  Apply
                </button>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-gray-500 text-sm md:text-base">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-700">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="cursor-pointer w-full bg-green-600 py-2 md:py-3 rounded-lg font-semibold hover:bg-green-700 transition text-sm md:text-base">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
