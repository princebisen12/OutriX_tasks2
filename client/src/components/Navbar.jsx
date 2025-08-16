import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalQty } = useCart();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const active = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="container flex h-16 items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-gray-900">
            STYLE<span className="text-brand-600">wALLAH</span>
          </Link>

          {/* Primary nav */}
          <div className="hidden sm:flex items-center gap-1">
            <NavLink to="/" className={active}>Home</NavLink>
            <NavLink to="/about" className={active}>About</NavLink>
            <NavLink to="/contact" className={active}>Contact</NavLink>
            <NavLink to="/orders" className={active}>Orders</NavLink>
          </div>
        </div>

        {/* Right: Auth + Cart */}
        <div className="flex items-center gap-3">
          <NavLink to="/cart" className="btn-ghost relative">
            <span>Cart</span>
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] leading-none px-1.5 py-0.5 rounded-full bg-red-500 text-white">
                {totalQty}
              </span>
            )}
          </NavLink>

          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-gray-700">
                Hi, <b>{user.name}</b>
              </span>
              <button onClick={handleLogout} className="btn-outline">
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn-primary">
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
