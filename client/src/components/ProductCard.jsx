import React from "react";
import { useCart } from "../context/CartContext";

function Stars({ rating = 0 }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((on, idx) => (
        <svg
          key={idx}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={on ? "currentColor" : "none"}
          className={`w-4 h-4 ${on ? "text-amber-500" : "text-gray-300"} stroke-current`}
        >
          <path strokeWidth="1" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 0 0-1.176 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 0 0 .95-.69l1.07-3.292Z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ p }) {
  const { addToCart } = useCart();

  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(p.price);

  return (
    <div className="card card-hover overflow-hidden group">
      {/* image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={p.image}
          alt={p.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 badge">{p.category}</span>
      </div>

      {/* content */}
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{p.name}</h3>
        <div className="flex items-center justify-between">
          <Stars rating={p.rating} />
          <span className="font-bold text-gray-900">{price}</span>
        </div>

        <button
          onClick={() => addToCart(p, 1)}
          className="btn-primary w-full mt-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
