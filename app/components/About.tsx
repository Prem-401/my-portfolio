"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="min-h-screen py-28 px-6 text-gray-900 dark:text-white relative z-10 flex flex-col items-center justify-center transition-colors duration-500">
            <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
            >
                About <span className="text-purple-600 dark:text-purple-500">Me</span>
            </motion.h2>

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                {/* Left Side: Image container with glowing effects */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative w-72 h-72 md:w-96 md:h-96 flex-shrink-0"
                >
                    {/* Subtle glow behind the image */}
                    <div className="absolute inset-0 bg-purple-500/20 dark:bg-purple-600/30 rounded-full blur-3xl animate-pulse -z-10"></div>

                    <div className="w-full h-full p-2 bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl md:rounded-3xl shadow-2xl relative">
                        <div className="w-full h-full bg-white dark:bg-black rounded-xl md:rounded-2xl overflow-hidden relative">
                            <Image
                                src="/profile.jpg"
                                alt="Prem's Profile Picture"
                                fill
                                className="object-cover object-top hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Details */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col space-y-6 text-center md:text-left"
                >
                    <h3 className="text-3xl font-semibold text-purple-700 dark:text-purple-400">
                        Who am I?
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        I'm a passionate developer with expertise in <span className="font-semibold text-purple-600 dark:text-purple-400">Cybersecurity, Machine Learning, and Full Stack Development</span>.
                        I love building applications that solve real-world problems and creating engaging user experiences.
                        With a strong background in Java and modern web technologies, I'm always looking to push boundaries and learn new things.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div className="bg-purple-50/80 dark:bg-white/5 border border-purple-100 dark:border-white/10 p-4 rounded-xl backdrop-blur-sm transition-colors">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Experience</p>
                            <p className="font-semibold text-gray-900 dark:text-white">3+ Years</p>
                        </div>
                        <div className="bg-purple-50/80 dark:bg-white/5 border border-purple-100 dark:border-white/10 p-4 rounded-xl backdrop-blur-sm transition-colors">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Projects</p>
                            <p className="font-semibold text-gray-900 dark:text-white">20+ Completed</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <a href="#contact" className="inline-block px-8 py-3 bg-purple-600 text-white rounded-full text-lg shadow-[0_0_20px_rgba(147,51,234,0.3)] dark:shadow-lg dark:hover:bg-purple-600 hover:bg-purple-700 transition-colors">
                            Let's Connect
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
