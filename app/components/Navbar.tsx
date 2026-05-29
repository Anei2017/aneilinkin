'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMobileMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
              AI
            </div>
            <span className="font-bold text-lg">LinkedAI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Features
            </a>
            <a href="#ai-studio" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              AI Studio
            </a>
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              How It Works
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Testimonials
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Pricing
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex items-center gap-2 px-6 py-2 rounded-full border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.02c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.15.09 2.44.13v2.83h-1.68c-1.31 0-1.56.62-1.56 1.53v2.01h3.1l-4.04 3.54V20H8.29z"/>
              </svg>
              Connect LinkedIn
            </button>
            <button className="hidden sm:block px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition">
              Sign In
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-800">
            <a href="#features" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Features
            </a>
            <a href="#ai-studio" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              AI Studio
            </a>
            <a href="#how-it-works" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              How It Works
            </a>
            <a href="#testimonials" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Testimonials
            </a>
            <a href="#pricing" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition">
              Pricing
            </a>
            <div className="mt-4 space-y-2">
              <button className="w-full px-6 py-2 rounded-full border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.02c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.15.09 2.44.13v2.83h-1.68c-1.31 0-1.56.62-1.56 1.53v2.01h3.1l-4.04 3.54V20H8.29z"/>
                </svg>
                Connect LinkedIn
              </button>
              <button className="w-full px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
