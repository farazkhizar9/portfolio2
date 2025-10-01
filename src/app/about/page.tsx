"use client";
import React from "react";
import { FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

const About: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <motion.h1
        className="text-3xl font-bold text-center text-blue-700 mb-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h1>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4 text-blue-700">
            Hi, I'm Faraz Khizar 👋
          </h2>
          <p className="text-blue-400 mb-6 leading-relaxed">
            "My name is Muhammad Faraz Khizar, a passionate and dedicated Web Developer, AI 
            Developer, and Programmer with a strong focus on building modern, scalable, and user-
            friendly digital solutions. I specialize in AI automation and web technologies, combining
             creativity with technical expertise to deliver professional and impactful projects. My goal is 
             to leverage technology to solve real-world problems while continuously enhancing my 
             skills and contributing to the world of innovation."
          </p>

          {/* Download Resume */}
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl 
                       bg-red-700 backdrop-blur-md border border-black/20 
                       text-white-900 font-medium shadow-md hover:bg-blue-500 
                       transition transform hover:scale-105 hover:shadow-lg"
          >
            <FaDownload className="text-white-800" />
            Download Resume
          </a>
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
            src="/faraz3.png" // 👉 apni photo `public/myphoto.jpg` me rakho
            alt="Faraz Khizar"
            className="rounded-2xl shadow-xl w-72 h-72 object-cover 
                       border-4 border-blue-500 hover:scale-105 transition"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
