import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { products, addProduct, editProduct } = useContext(ProductContext);
  const [form, setForm] = useState({
    name: "",
    old_price: "",
    new_price: "",
    image: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct(form);
    setForm({ name: "", old_price: "", new_price: "", image: "" });
  };

  return (
    <div className="bg-gray-200">
      <div className="min-h-screen  p-8 w-4/5 mx-auto">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {/* Add Product Form */}
        <form onSubmit={handleSubmit} className=" p-6 rounded-lg mb-8 bg-white">
          <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
          <input
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full mb-3 border border-gray-400 p-2 rounded text-black"
          />
          <input
            type="text"
            placeholder="Old Price"
            value={form.old_price}
            onChange={(e) => setForm({ ...form, old_price: e.target.value })}
            className="w-full mb-3 border border-gray-400 p-2 rounded text-black"
          />
          <input
            type="text"
            placeholder="New Price"
            value={form.new_price}
            onChange={(e) => setForm({ ...form, new_price: e.target.value })}
            className="w-full mb-3 border border-gray-400 p-2 rounded text-black"
          />
          <input
            type="text"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full mb-3 border border-gray-400 p-2 rounded text-black"
          />
          <button className="bg-orange-600 text-gray-900 px-4 py-2 rounded hover:bg-orange-700">
            Add Product
          </button>
        </form>

        {/* Product List */}

        <h2 className="text-2xl font-semibold mb-4">Manage Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-lg text-center">
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-cover rounded-md"
              />
              <h3 className="mt-2 font-semibold">{p.name}</h3>
              <p className="text-gray-400 line-through">${p.old_price}</p>
              <p className="text-orange-500">${p.new_price}</p>

              {/* Navigate to Product Page */}
              <Link
                to={`/product/${p.id}`}
                className="block mt-3 bg-orange-600 text-white py-2 rounded hover:bg-orange-700"
              >
                View Product
              </Link>

              {/* Edit Button (example: inline quick edit) */}
              <button
                onClick={() => editProduct(p.id, { new_price: "99.99" })}
                className="mt-2 bg-yellow-600 text-white py-2 px-4 rounded hover:bg-yellow-700"
              >
                Quick Edit Price
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
