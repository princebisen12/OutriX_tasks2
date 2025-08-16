import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();

  // Find product by ID (convert id to number)
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <h2 className="text-lg font-semibold">Product not found</h2>
        <Link to="/" className="btn-primary mt-4">Go Back</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.img,
      qty: 1
    });
  };

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Image */}
      <img
        src={product.img}
        alt={product.name}
        className="w-full h-[500px] object-cover rounded-lg shadow"
      />

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-lg text-gray-700 mb-4">{product.description}</p>
        <p className="text-2xl font-semibold mb-6">₹{product.price}</p>

        <button
          onClick={handleAddToCart}
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
        >
          Add to Cart
        </button>

        <div className="mt-4">
          <Link to="/" className="text-blue-600 hover:underline">← Back to Products</Link>
        </div>
      </div>
    </div>
  );
}
