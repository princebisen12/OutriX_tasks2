import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 font-poppins">
      <h1 className="text-3xl font-bold text-center mb-8">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <Link to={`/product/${p.id}`}>
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-48 object-cover"
              />
            </Link>
            <div className="p-4">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-pink-600 font-bold">₹{p.price}</p>
              <Link
                to={`/product/${p.id}`}
                className="mt-3 inline-block bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
