"use client";
import React from "react";
import Link from "next/link";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-blue-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left Side Brand Name */}
        <h1 className="text-xl font-bold">My Portfolio</h1>

        {/* Right Side Links */}
        <ul className="flex space-x-6">
          <li>
            <Link href="/" className="hover:text-gray-400 font-bold transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-gray-400 font-bold transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/projects" className="hover:text-gray-400 font-bold transition">
              Projects
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-400 font-bold transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
