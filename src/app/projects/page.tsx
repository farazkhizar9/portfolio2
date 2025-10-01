"use client";
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Discover modern essentials",
    desc: "A modern online shopping platform built with Next.js, TypeScript and Tailwind CSS.",
    image: "/lll.png",
    link: "https://project9-jd5k.vercel.app/",
  },
  {
    title: "Welcome to Cycle Store",
    desc: "An cycle store using OpenAI API integrated into a web app.",
    image: "/llll.png",
    link: "https://run9-ntce04asa-faraz-khizars-projects.vercel.app/",
  },
  {
    title: "Portfolio Website",
    desc: "A personal portfolio showcasing my projects and skills.",
    image: "/l.png",
    link: "https://example.com/portfolio",
  },
  {
    title: "My Store",
    desc: "A scalable blog application with authentication and CMS features.",
    image: "/image.png",
    link: "https://vip-kohl-six.vercel.app/",
  },
];

const Projects: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      {/* Heading */}
      <motion.h1
        className="text-3xl font-bold text-center text-blue-700 mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h1>

      {/* Project Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* Project Info */}
            <div className="p-6 space-y-3">
              <h2 className="text-xl font-semibold text-gray-800">
                {project.title}
              </h2>
              <p className="text-gray-600">{project.desc}</p>

              {/* Button */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
              >
                View Project
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
