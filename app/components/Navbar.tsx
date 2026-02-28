"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Project", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/60 dark:bg-black/50 border-b border-gray-200/50 dark:border-white/10 z-50"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-gray-800 dark:text-white">

          {/* Left Side: Hamburger (Mobile) + Logo */}
          <div className="flex items-center gap-4">
            <button
              className="md:hidden p-2 -ml-2 rounded-md hover:bg-gray-200/50 dark:hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-xl font-bold text-purple-600 dark:text-purple-400">
              Prem.dev
            </h1>
          </div>

          {/* Right Side: Desktop Links + Download + Theme Toggle */}
          <div className="flex items-center space-x-2 md:space-x-6">

            {/* Desktop Links */}
            <div className="space-x-6 hidden md:flex mr-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm font-medium hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  {link.name}
                </a>
              ))}
            </div>

            {/* Resume Download */}
            <a
              href="/resume.pdf"
              download="Prem_Resume.pdf"
              className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-white/10 transition-colors flex items-center gap-2 group"
              title="Download Resume"
            >
              <Download className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
              <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-purple-600 dark:group-hover:text-purple-400">Resume</span>
            </a>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-purple-600" />
                )}
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[73px] left-0 w-full bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-white/10 shadow-xl z-40 md:hidden flex flex-col"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-white/5 hover:bg-purple-50 dark:hover:bg-white/5 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
