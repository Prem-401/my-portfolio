"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="min-h-screen py-28 px-6 text-gray-900 dark:text-white relative z-10 flex flex-col items-center justify-center transition-colors duration-500">

            <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
            >
                Get In <span className="text-purple-600 dark:text-purple-500">Touch</span>
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-2xl bg-white/60 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-8 md:p-12 rounded-2xl backdrop-blur-md shadow-2xl relative transition-colors"
            >
                {/* Glow behind form */}
                <div className="absolute inset-0 rounded-2xl border border-purple-500/10 dark:border-purple-500/20 animate-pulse pointer-events-none"></div>

                <form className="space-y-6 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1 space-y-2">
                            <label htmlFor="name" className="text-sm text-gray-600 dark:text-gray-400 ml-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-400 dark:placeholder:text-white/20"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="flex-1 space-y-2">
                            <label htmlFor="email" className="text-sm text-gray-600 dark:text-gray-400 ml-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-400 dark:placeholder:text-white/20"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm text-gray-600 dark:text-gray-400 ml-1">Message</label>
                        <textarea
                            id="message"
                            rows={5}
                            className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none placeholder:text-gray-400 dark:placeholder:text-white/20"
                            placeholder="How can I help you?"
                        ></textarea>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02, backgroundColor: "#9333ea" }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 mt-4 bg-purple-600 rounded-lg text-lg font-semibold text-white shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all"
                    >
                        Send Message
                    </motion.button>
                </form>

                <div className="mt-10 flex flex-col items-center border-t border-gray-200 dark:border-white/10 pt-8">
                    <p className="text-gray-500 dark:text-gray-400 mb-6 font-medium">Or connect with me on</p>
                    <div className="flex justify-center space-x-6">
                        <motion.a
                            whileHover={{ scale: 1.2, color: "#0077b5" }}
                            href="https://www.linkedin.com/in/prem-bhandari-b05773264/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-[#0077b5] dark:text-gray-300 transition-colors"
                            title="LinkedIn"
                        >
                            <Linkedin className="w-8 h-8" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.2, color: "#ffffff" }}
                            href="https://github.com/Prem-401"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-[#171515] dark:text-gray-300 transition-colors"
                            title="GitHub"
                        >
                            <Github className="w-8 h-8" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.2, color: "#ea4335" }}
                            href="mailto:bhandariprem004@gmail.com"
                            className="text-gray-500 hover:text-[#ea4335] dark:text-gray-300 transition-colors"
                            title="Email"
                        >
                            <Mail className="w-8 h-8" />
                        </motion.a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
