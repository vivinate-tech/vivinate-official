"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/#contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center ${
          scrolled ? "pt-4" : "pt-8"
        }`}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-300 w-full max-w-5xl mx-4 rounded-full bg-[var(--color-midnight)] z-[60] border border-[rgba(255,255,255,0.08)] ${
            scrolled ? "px-6 py-2 shadow-lg" : "px-8 py-3"
          }`}
        >
          <Link href="/" className="flex items-center w-28 md:w-40">
            <Image
              src="/logo.png"
              alt="Vivinate Logo"
              width={500}
              height={500}
              className="h-8 md:h-10 w-auto object-contain scale-[1.5] md:scale-[2.2] origin-[center_left]"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-[var(--color-cyan)] drop-shadow-none hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)] transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <a 
              href="/#contact"
              className="px-5 py-2.5 rounded-full bg-[var(--color-indigo)] hover:bg-[var(--color-indigo-glow)] transition-colors text-sm font-medium shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)]"
            >
              Get Started
            </a>
          </div>

          {/* Mobile hamburger */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--color-midnight)] flex flex-col pt-24 px-8"
          >
            <button 
              className="absolute top-8 right-8 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col space-y-8 mt-12">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-syne text-4xl font-bold"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-8 block"
              >
                <a 
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block px-8 py-4 rounded-full bg-[var(--color-indigo)] text-lg font-medium"
                >
                  Get Started
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
