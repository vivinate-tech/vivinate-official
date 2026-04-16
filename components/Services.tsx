"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush, Code2, Megaphone, Share2, ShoppingCart, LifeBuoy } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Paintbrush,
    title: "Design",
    short: "Interfaces that inspire",
    desc: "From branding to UI/UX, we design experiences that captivate and convert.",
    tags: ["Figma", "UI/UX", "Brand Identity"]
  },
  {
    icon: Code2,
    title: "Development",
    short: "Code that scales",
    desc: "Robust web and mobile applications built with cutting-edge architectures.",
    tags: ["Next.js", "React Native", "Node.js"]
  },
  {
    icon: Megaphone,
    title: "Marketing",
    short: "Growth, engineered",
    desc: "Data-driven campaigns to skyrocket your customer acquisition.",
    tags: ["SEO", "PPC", "Analytics"]
  },
  {
    icon: Share2,
    title: "Social Media",
    short: "Your voice, amplified",
    desc: "Engaging content that builds tribes and fuels organic reach.",
    tags: ["Strategy", "Content", "Community"]
  },
  {
    icon: ShoppingCart,
    title: "eCommerce",
    short: "Sell without friction",
    desc: "High-converting online stores that make buying a breeze.",
    tags: ["Shopify", "WooCommerce", "Stripe"]
  },
  {
    icon: LifeBuoy,
    title: "Help & Support",
    short: "Always in your corner",
    desc: "24/7 technical support and maintenance for complete peace of mind.",
    tags: ["Maintenance", "Security", "Uptime"]
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-16">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive digital solutions tailored for your business growth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => {
          const isHovered = hoveredIndex === idx;
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="glass p-8 rounded-2xl relative overflow-hidden group cursor-pointer transition-colors border border-[var(--color-glass-border)] hover:border-[var(--color-indigo-glow)]"
              layout
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-xl bg-[rgba(91,33,182,0.2)] flex items-center justify-center mb-6 text-[var(--color-indigo-light)] group-hover:text-[var(--color-cyan-neon)] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-syne text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-[var(--color-indigo-light)] mb-4">{service.short}</p>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.tags.map(tag => (
                          <span key={tag} className="text-xs px-2 py-1 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-gray-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href="/#contact" className="text-sm font-semibold text-[var(--color-cyan-neon)] hover:text-white transition-colors flex items-center">
                        Learn More <span className="ml-2">→</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Hover Glow Background */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br from-[rgba(124,58,237,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl`} 
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
