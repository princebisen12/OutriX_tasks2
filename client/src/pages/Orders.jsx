import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(storedOrders);
  }, []);

  if (orders.length === 0) {
    return (
      <div className="container py-20 text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4208/4208395.png"
          alt="Empty orders"
          className="w-32 mx-auto mb-4"
        />
        <h2 className="text-2xl font-semibold text-pink-600">No orders yet</h2>
        <p className="text-gray-600 mt-2">
          Looks like you haven’t placed any orders yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition"
        >
          🛍️ Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold text-pink-600 mb-8 text-center">
        My Orders
      </h1>

      <div className="space-y-8">
        {orders.map((order, index) => (
          <div
            key={order.id || index}
            className="bg-pink-50 border border-pink-100 shadow-lg rounded-xl p-6 hover:shadow-xl transition"
          >
            {/* Order Header */}
            <div className="flex flex-wrap justify-between items-center mb-4">
              <span className="text-sm text-gray-500">
                📅 Order Date: <b>{order.date}</b>
              </span>
              <span className="text-sm bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full">
                Order #{index + 1}
              </span>
            </div>

            {/* Customer Info */}
            {order.name && (
              <div className="mb-4 text-sm text-gray-700">
                <p><b>Name:</b> {order.name}</p>
                <p><b>Email:</b> {order.email}</p>
                <p><b>Address:</b> {order.address}</p>
                <p><b>Phone:</b> {order.phone}</p>
              </div>
            )}

            {/* Items */}
            <div className="divide-y divide-gray-200">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between py-3 text-gray-700"
                >
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span className="font-semibold text-pink-600">
                    ₹{(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between font-bold text-lg mt-4 text-pink-700">
              <span>Total</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
