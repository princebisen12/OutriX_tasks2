import React from "react";

export default function About() {
  return (
    <div className="container py-16">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        About <span className="text-brand-600">STYLEwALLAH</span>
      </h1>

      {/* Intro */}
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        At STYLEwALLAH, we believe that fashion is more than just clothing —
        it’s a way to express yourself. Our mission is to bring you the latest
        trends with the highest quality, all at an affordable price.
      </p>

      {/* Grid Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt="Fashion Store"
          className="w-full rounded-lg shadow-lg"
        />

        {/* Text Content */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Started with a small idea and a big dream, STYLEwALLAH has grown
            into a leading fashion destination. We work directly with trusted
            suppliers and talented designers to bring unique styles to your
            wardrobe.
          </p>
          <p className="text-gray-600 mb-6">
            Every product is carefully curated to meet our high standards for
            quality, comfort, and style. Whether you’re looking for casual wear
            or something special, we’ve got you covered.
          </p>
          <a
            href="/"
            className="inline-block btn-primary"
          >
            Shop Now
          </a>
        </div>
      </div>

      {/* Features */}
      <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-2">High Quality</h3>
          <p className="text-gray-600 text-sm">
            We ensure every product meets the highest quality standards.
          </p>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-2">Affordable Prices</h3>
          <p className="text-gray-600 text-sm">
            Stylish fashion should be accessible to everyone.
          </p>
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-2">Fast Shipping</h3>
          <p className="text-gray-600 text-sm">
            Get your favorite products delivered quickly and safely.
          </p>
        </div>
      </div>
    </div>
  );
}
