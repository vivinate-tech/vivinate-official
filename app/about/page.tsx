"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Smartphone, Globe, Cloud, Cpu, Users, Code, Layers, Zap, TrendingUp } from "lucide-react";
import Process from "@/components/Process";

export default function About() {
  const [isFlipped, setFlipped] = useState(false);

  return (
    <div className="pt-32 pb-24 relative z-10">
      {/* Background ambient glow */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[var(--color-indigo)] rounded-full mix-blend-screen filter blur-[120px] opacity-10 pointer-events-none -z-10" />

      {/* Top Section */}
      <div className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-syne text-6xl md:text-8xl font-bold tracking-tighter">
            We&apos;re <span className="gradient-text">Vivinate.</span>
          </h1>
        </motion.div>

        {/* Flip Card: Who Are We / Mission */}
        <motion.div
          onHoverStart={() => setFlipped(true)}
          onHoverEnd={() => setFlipped(false)}
          style={{ perspective: 1000 }}
          className="w-full max-w-4xl mx-auto mb-24 relative cursor-pointer"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
            className="w-full relative"
          >
            {/* Front: Who Are We (Provides Height) */}
            <motion.div
              style={{ backfaceVisibility: "hidden" }}
              className="w-full glass rounded-3xl p-10 md:p-16 flex flex-col items-center justify-center text-center glow-indigo"
            >
              <h2 className="font-syne text-4xl font-bold mb-6 text-white tracking-tight">Who Are We</h2>
              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl">
                We&apos;re a passionate team of developers, designers, and tech problem-solvers based in Atlanta, GA. With diverse skills and a shared commitment to excellence, we&apos;ve come together to support small businesses with the kind of digital solutions typically reserved for larger companies. At Vivinate, we believe in staying agile, listening closely, and delivering work that not only looks great but performs seamlessly. We&apos;re not just here to build—we&apos;re here to partner with you.
              </p>
              <div className="mt-8 text-sm text-[var(--color-cyan-neon)] opacity-60 uppercase font-medium tracking-widest animate-pulse">
                Hover to reveal Our Mission
              </div>
            </motion.div>

            {/* Back: Our Mission (Absolute Overlay) */}
            <motion.div
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              className="absolute inset-0 w-full h-full glass rounded-3xl p-10 md:p-16 flex flex-col items-center justify-center text-center bg-[rgba(10,10,11,0.95)] border border-[rgba(255,255,255,0.05)] shadow-[0_0_40px_rgba(34,211,238,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cyan-neon)] to-transparent opacity-[0.05] rounded-3xl pointer-events-none" />
              <h2 className="font-syne text-4xl font-bold mb-6 text-[var(--color-cyan-neon)] tracking-tight relative z-10">Our Mission</h2>
              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl relative z-10">
                Our mission at Vivinate is to empower small businesses with innovative, high-quality technology solutions that are both effective and affordable. We strive to simplify the digital world for our clients—delivering custom mobile apps, websites, cloud infrastructure, and AI tools with a personal touch and a strong focus on service. We&apos;re here to build lasting partnerships and help our clients grow with confidence in the digital age.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* What We Do */}
        <div className="mb-8">
          <h2 className="font-syne text-4xl font-bold text-center mb-12 tracking-tight">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Smartphone, title: "Mobile App Development", desc: "Custom iOS and Android apps built for performance and user experience." },
              { icon: Globe, title: "Website Design & Development", desc: "Modern, responsive websites that reflect your brand and drive results." },
              { icon: Cloud, title: "Cloud Infrastructure", desc: "Scalable, secure solutions to support your operations and growth." },
              { icon: Cpu, title: "AI Integration", desc: "Intelligent features that enhance your products and streamline your workflows." }
            ].map((val, i) => (
              <motion.div 
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl flex flex-col items-start glow-indigo transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(124,58,237,0.1)] flex items-center justify-center mb-6 border border-[rgba(124,58,237,0.2)]">
                  <val.icon className="w-6 h-6 text-[var(--color-cyan-neon)]" />
                </div>
                <h3 className="font-syne text-2xl font-bold mb-3 tracking-tight">{val.title}</h3>
                <p className="text-gray-400">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* How We Do (Imported Process Timeline) */}
      <Process />

      {/* Bottom Section */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        {/* Why Choose Us */}
        <div className="mb-24">
          <h2 className="font-syne text-4xl font-bold text-center mb-6 tracking-tight">Why Choose Us?</h2>
          <p className="text-center text-gray-400 max-w-3xl mx-auto mb-12 text-lg">
            At Vivinate, we take pride in being hands-on and detail-oriented, ensuring your ideas are brought to life just as you imagine. Here&apos;s what sets us apart:
          </p>
          <div className="space-y-6">
            {[
              { icon: Users, title: "Client-Centered Approach", desc: "We listen first, build second. Your vision guides every step of our process." },
              { icon: Code, title: "Custom-Built Solutions", desc: "No templates, no shortcuts—just tailored apps and websites built to your exact needs." },
              { icon: Layers, title: "Full-Stack Expertise", desc: "From iOS and Android apps to web platforms and cloud infrastructure, we cover it all." },
              { icon: Zap, title: "Agile & Efficient", desc: "We're a tight-knit team of experts who move fast, communicate clearly, and deliver reliably." },
              { icon: TrendingUp, title: "Scalable Support", desc: "Whether you're a startup or growing enterprise, we adapt and scale with you." }
            ].map((val, i) => (
              <motion.div 
                key={val.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-6 group hover:border-[rgba(124,58,237,0.3)] transition-colors"
              >
                <div className="w-14 h-14 flex-shrink-0 rounded-full bg-[rgba(10,10,11,0.5)] border border-[rgba(255,255,255,0.05)] group-hover:border-[rgba(124,58,237,0.4)] flex items-center justify-center transition-colors">
                  <val.icon className="w-6 h-6 text-[#9ca3af] group-hover:text-[var(--color-cyan-neon)] transition-colors" />
                </div>
                <div>
                  <h3 className="font-syne text-xl font-bold mb-2 text-white">{val.title}</h3>
                  <p className="text-gray-400 m-0 leading-relaxed">{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-[var(--color-midnight)] rounded-3xl p-12 border border-[rgba(255,255,255,0.05)] shadow-[0_0_50px_rgba(124,58,237,0.05)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-indigo)] to-transparent opacity-10 pointer-events-none" />
          <h2 className="font-syne text-4xl font-bold mb-8 relative z-10 tracking-tight">Ready to elevate your digital presence?</h2>
          <Link 
            href="/#contact"
            className="relative z-10 px-8 py-4 rounded-full bg-[var(--color-indigo)] hover:bg-[var(--color-indigo-glow)] transition-colors inline-flex items-center text-white font-bold text-lg shadow-[0_0_20px_rgba(124,58,237,0.4)]"
          >
            Let&apos;s Work Together
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
