import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="container py-16">
      {/* Page Heading */}
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      <p className="text-center text-gray-600 max-w-xl mx-auto mb-12">
        Have a question, feedback, or just want to say hello? We’d love to hear
        from you. Fill out the form below or reach us directly.
      </p>

      {/* Grid: Contact Form + Info */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <div className="card p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                className="w-full border rounded px-3 py-2"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                className="w-full border rounded px-3 py-2"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                className="w-full border rounded px-3 py-2"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                className="w-full border rounded px-3 py-2"
                rows="4"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-2 font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="card p-6 shadow-lg space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Our Store</h2>
            <p className="text-gray-600">
              123 Fashion Street, Rajahmundary, India 400001
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Email</h2>
            <p className="text-gray-600">support@stylewallah.com</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Phone</h2>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Working Hours</h2>
            <p className="text-gray-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
            <p className="text-gray-600">Sunday: Closed</p>
          </div>

          
        </div>
      </div>
    </div>
  );
}
