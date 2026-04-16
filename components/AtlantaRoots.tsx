"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function AtlantaRoots() {
  return (
    <section className="py-24 relative overflow-hidden flex flex-col items-center justify-center border-y border-[var(--color-glass-border)] bg-[rgba(255,255,255,0.01)] mt-20">
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--color-indigo)_0%,_transparent_70%)]" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium tracking-wide whitespace-nowrap">Based in Atlanta, GA</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-syne text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white flex flex-wrap justify-center gap-x-3"
        >
          <span>Local Touch.</span> <span className="gradient-text">Enterprise Results.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12"
        >
          We bring Silicon Valley standards to Atlanta&apos;s small businesses, providing elite digital services right in your backyard.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
        >
          <div className="glass p-8 rounded-2xl flex flex-col items-center justify-center">
            <MapPin className="w-8 h-8 text-[var(--color-cyan-neon)] mb-4" />
            <span className="font-syne text-3xl font-bold text-white mb-2">100%</span>
            <span className="text-sm text-gray-400">Atlanta-Focused</span>
          </div>
          <div className="glass p-8 rounded-2xl flex flex-col items-center justify-center">
            <span className="font-syne text-3xl font-bold text-white mb-2 glow-indigo text-[var(--color-indigo-light)]">Since 2024</span>
            <span className="text-sm text-gray-400">Serving Local Small Businesses</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
