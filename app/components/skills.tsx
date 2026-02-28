"use client";
import { motion } from "framer-motion";

const skillCategories = [
    {
        title: "Frontend",
        skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    },
    {
        title: "Backend",
        skills: ["Node.js", "Python", "Java", "SQL", "MongoDB"],
    },
    {
        title: "Tools & Others",
        skills: ["Git", "Docker", "Machine Learning", "Android SDK", "Cybersecurity Basics"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="min-h-screen py-28 px-6 text-gray-900 dark:text-white relative z-10 transition-colors duration-500">

            <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-5xl font-bold text-center mb-20 text-gray-900 dark:text-white"
            >
                Technical <span className="text-purple-600 dark:text-purple-500">Skills</span>
            </motion.h2>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
                {skillCategories.map((category, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.2 }}
                        className="bg-purple-50/80 dark:bg-white/5 border border-purple-100 dark:border-white/10 p-8 rounded-2xl backdrop-blur-sm shadow-xl dark:shadow-none transition-colors"
                    >
                        <h3 className="text-2xl font-semibold mb-6 text-purple-700 dark:text-purple-400">
                            {category.title}
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill, sIdx) => (
                                <motion.span
                                    key={sIdx}
                                    whileHover={{ scale: 1.1, backgroundColor: "rgba(168, 85, 247, 0.4)", color: "#fff" }}
                                    className="px-4 py-2 bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 text-purple-800 dark:text-white rounded-full text-sm font-medium transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
