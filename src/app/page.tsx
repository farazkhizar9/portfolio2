"use client";
import React from "react";
import { FaGithub, FaFacebook, FaTiktok } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Home: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
      {/* Left Side - Info */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl font-bold text-white">
          Hi, I'm <span className="text-red-700">Faraz Khizar</span>
        </h1>

        {/* Typing Animation */}
        <h2 className="text-2xl text-blue-700 font-bold">
          <TypeAnimation
            sequence={[
              "AI Developer", 2000,
              "Web Developer", 2000,
              "Programmer", 2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        <p className="text-blue-400 leading-relaxed">
          I am passionate about building modern web applications with Next.js,
          TypeScript, and AI-powered solutions. My focus is on creating
          efficient, scalable, and user-friendly digital products.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <a
            href="/resume.pdf"
            download
            className="px-5 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Download Resume
          </a>
          <a
            href="/contact"
            className="px-5 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Contact Me
          </a>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-6 pt-4">
          <a
            href="https://github.com/farazkhizar9/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-blue-700 hover:text-blue-600 text-2xl transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-blue-700 hover:text-blue-600 text-2xl transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.tiktok.com/@malikfaraz9310?is_from_webapp=1&sender_device=pc/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-blue-700 hover:text-blue-600 text-2xl transition"
          >
            <FaTiktok />
          </a>
        </div>
      </motion.div>

      {/* Right Side - Picture */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src="/faraz3.png" // 👉 apni picture `public/faraz.png` me rakho
          alt="Faraz Khizar"
          className="w-64 h-64 object-cover rounded-full shadow-lg border-4 border-blue-500"
        />
      </motion.div>
    </section>
  );
};

export default Home;
