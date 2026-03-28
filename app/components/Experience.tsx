"use client";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "Cyber Threat Predictive Analytics using Machine Learning",
    organization: "Final Year Project – University of West London",
    period: "Final Year",
    description:
      "Developed a machine learning-based project focused on analyzing cybersecurity data to predict potential threats. Worked with datasets, trained models, and evaluated results to improve prediction accuracy and understand cyber threat patterns.",
    tags: ["Machine Learning", "Python", "Cybersecurity", "Data Analysis"],
  },
  {
    type: "work",
    title: "Android Application Development",
    organization: "Academic Projects",
    period: "During Studies",
    description:
      "Designed and developed Android applications using Java in Android Studio. Built a login & registration app with multiple screens and user input validation, and created a pizza ordering app that calculates orders and displays results through an interactive interface.",
    tags: ["Java", "Android Studio", "UI/UX", "Mobile Dev"],
  },
  {
    type: "work",
    title: "Machine Learning and Data Analysis Practice",
    organization: "Self-Directed Learning",
    period: "Ongoing",
    description:
      "Explored machine learning concepts by working with datasets and implementing basic algorithms for data analysis and prediction. Focused on understanding model training, evaluation, and improving accuracy.",
    tags: ["Python", "Machine Learning", "Data Analysis", "scikit-learn"],
  },
  {
    type: "work",
    title: "Version Control and Project Management",
    organization: "Academic & Personal Projects",
    period: "Ongoing",
    description:
      "Used GitHub to manage and share project code, track changes, and maintain project repositories while developing academic and personal projects.",
    tags: ["GitHub", "Git", "Version Control", "Project Management"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen py-28 px-6 text-gray-900 dark:text-white relative z-10 flex flex-col items-center transition-colors duration-500"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
      >
        My <span className="text-purple-600 dark:text-purple-500">Experience</span>
      </motion.h2>

      <div className="w-full max-w-3xl relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-purple-500/20 dark:bg-purple-500/30 hidden sm:block" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex gap-6 items-start"
            >
              {/* Icon dot */}
              <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-purple-600/10 dark:bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shadow-md">
                {exp.type === "education" ? (
                  <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                ) : (
                  <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                )}
              </div>

              {/* Card */}
              <div className="flex-1 bg-white/60 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 backdrop-blur-sm shadow-lg hover:shadow-purple-500/10 transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                  <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-500/10 px-3 py-1 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-3">{exp.organization}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
