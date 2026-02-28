"use client";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Cyber Threat ML",
    desc: "Predict cyber attacks using machine learning.",
  },
  {
    title: "Android Nepali App",
    desc: "Java Android app for Nepali community.",
  },
  {
    title: "Business Manager",
    desc: "Full stack SME management system.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-28 px-6 text-gray-900 dark:bg-black dark:text-white transition-colors duration-500">

      {/* section title animation */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-center mb-20 text-gray-900 dark:text-white"
      >
        Featured Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {projects.map((p, i) => (

          <motion.div
            key={i}
            initial={{ opacity: 0, y: 80, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2, type: "spring", stiffness: 80 }}
            className="h-full flex flex-col"
          >
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.3}
              scale={1.05}
              className="rounded-2xl h-full flex flex-col"
            >
              <motion.div
                whileHover={{ y: -12 }}
                className="flex-grow flex flex-col relative bg-gradient-to-br from-purple-100/80 to-blue-100/80 dark:from-purple-600/20 dark:to-blue-600/20 
                border border-gray-200 dark:border-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-xl dark:shadow-2xl"
              >
                {/* glow border */}
                <div className="absolute inset-0 rounded-2xl border border-purple-500/10 dark:border-purple-500/20 animate-pulse pointer-events-none"></div>

                <div className="flex-grow">
                  <h3 className="text-2xl font-semibold mb-4 text-purple-700 dark:text-purple-400">
                    {p.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-6">{p.desc}</p>
                </div>

                <div className="flex start mt-auto">
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 hover:scale-110 transition-all shadow-md dark:shadow-none">
                    View Project
                  </button>
                </div>
              </motion.div>
            </Tilt>
          </motion.div>

        ))}
      </div>
    </section>
  );
}
