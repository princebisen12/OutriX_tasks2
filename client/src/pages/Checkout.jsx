import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cart.length > 0 ? 5.99 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return alert("Your cart is empty");
    if (!name || !email || !address || !phone) {
      return alert("Please fill in all the details");
    }

    setLoading(true);

    // Save order in localStorage
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({
      id: Date.now(),
      customer: { name, email, address, phone },
      items: cart,
      total,
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    clearCart();

    navigate("/orders");
  };

  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      {/* Customer Details */}
      <div className="card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Customer Information</h2>
        <input
          type="text"
          placeholder="Full Name"
          className="input mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email Address"
          className="input mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Shipping Address"
          className="input mb-3"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        ></textarea>
        <input
          type="tel"
          placeholder="Phone Number"
          className="input mb-3"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      {/* Order Summary */}
      <div className="card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.name} × {item.qty}</span>
            <span>₹{(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
        <hr className="my-4" />
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span>₹{shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>

      <button
        className="btn-primary w-full"
        onClick={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}
