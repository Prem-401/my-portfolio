"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero({ currentSkill }: { currentSkill: string }) {
  return (
    <section className=" mini-h-screen pt-40 flex items-center justify-center text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-500">

      {/* glowing background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-3xl opacity-10 dark:opacity-30 animate-pulse pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 w-full max-w-4xl px-4"
        viewport={{ once: true }}
      >
        <h1 className="text-6xl md:text-7xl font-bold mb-4">
          Hi, I'm <span className="text-purple-600 dark:text-purple-500">Prem</span>
        </h1>

        <div className="h-12 mb-8 relative flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSkill}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-3xl text-purple-700 dark:text-purple-300 font-medium absolute"
            >
              {currentSkill}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-8 py-3 dark:px-6 dark:py-3 bg-purple-600 text-white rounded-full text-lg shadow-[0_0_20px_rgba(147,51,234,0.3)] dark:shadow-lg dark:hover:bg-purple-600 hover:bg-purple-700 transition-colors"
        >
          View Projects
        </motion.button>
      </motion.div>
    </section>
  );
}
