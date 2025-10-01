"use client";
import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${form.name}, your message has been sent!`);
    setForm({ name: "", email: "", message: "" }); // Reset form
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">Contact Me</h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Side - Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-purple-200 text-blue-700 shadow-md rounded-lg p-6 space-y-4"
        >
          <input
            type="text-blue-700"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-700"
          />
          <input
            type="email text-blue-700"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-700"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-700 h-32"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-3 rounded-md hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Right Side - Contact Info */}
        <div className="bg-purple-200 shadow-md rounded-lg p-6 space-y-6 text-left">
          <div className="flex items-center space-x-3">
            <FaEnvelope className="text-2xl text-blue-700" />
            <div>
              <h2 className="text-xl font-semibold text-red-700">Email</h2>
              <p className="text-blue-700">faraz.khizar.ai@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <FaPhone className="text-2xl text-blue-700" />
            <div>
              <h2 className="text-xl font-semibold text-red-700">Mobile</h2>
              <p className="text-blue-700">+92 325 4651897</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <FaMapMarkerAlt className="text-2xl text-blue-700" />
            <div>
              <h2 className="text-xl font-semibold text-red-700">Address</h2>
              <p className="text-blue-700">Kot Ismail, Tahsil Lalian, District Chiniot Punjab, Pakistan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
