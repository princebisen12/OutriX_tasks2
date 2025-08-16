import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-pink-100 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
        
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-pink-600">STYLEwALLAH</h3>
          <p className="text-gray-600 mt-2">
            Your go-to store for premium fashion finds.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:text-pink-500">Home</Link></li>
            <li><Link to="/about" className="hover:text-pink-500">About</Link></li>
            <li><Link to="/contact" className="hover:text-pink-500">Contact</Link></li>
            <li><Link to="/orders" className="hover:text-pink-500">Orders</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-2">Subscribe</h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 rounded-l border border-gray-300 flex-grow"
            />
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-r">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="bg-pink-200 text-center py-3 text-gray-600 text-sm">
        © {new Date().getFullYear()} STYLEwALLAH — All Rights Reserved
      </div>
    </footer>
  );
}
