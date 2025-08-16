import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

export default function Home() {
  const featured = products.slice(0, 6);

  return (
    <div className="font-poppins">
      {/* Hero Section */}
      <section className="bg-pink-100 py-16 relative overflow-hidden text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-pink-700 mb-4 drop-shadow">
          NEW ARRIVALS
        </h1>
        <p className="text-lg text-pink-500 mb-6">Just for you 💖</p>
        <Link
          to="/products"
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg transition"
        >
          Shop Now
        </Link>
        <img
          src="https://pngimg.com/d/flower_PNG54231.png"
          alt=""
          className="absolute top-4 left-4 w-20 opacity-60 animate-bounce"
        />
        <img
          src="https://pngimg.com/d/flower_PNG54227.png"
          alt=""
          className="absolute bottom-4 right-4 w-20 opacity-60 animate-bounce"
        />
      </section>

      {/* Categories */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-6xl mx-auto py-10 px-4">
        {[
          { name: "New", color: "bg-pink-200" },
          { name: "Best Sellers", color: "bg-yellow-200" },
          { name: "Sale", color: "bg-orange-200" },
          { name: "Gift Ideas", color: "bg-rose-200" },
        ].map((cat, i) => (
          <Link
            key={i}
            to="/products"
            className={`${cat.color} rounded-lg p-6 flex items-center justify-center text-lg font-semibold hover:scale-105 shadow transition`}
          >
            {cat.name}
          </Link>
        ))}
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((p) => (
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
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
                <p className="text-pink-600 font-bold">₹{p.price}</p>
                <Link
                  to={`/product/${p.id}`}
                  className="mt-3 inline-block bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded shadow"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-teal-200 text-center py-10 px-4">
        <h2 className="text-2xl font-bold mb-2">Subscribe</h2>
        <p className="mb-4 text-gray-700">We send cute emails 🌸</p>
        <div className="flex justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-l border border-gray-300 w-full"
          />
          <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-r">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-100 text-center py-6 mt-10">
        <p className="text-gray-600">
          © {new Date().getFullYear()} STYLEwALLAH — All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
