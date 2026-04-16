"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  { num: "01", title: "Initial Consultation", desc: "Customer shares their idea and vision. We discuss goals, preferences, and scope." },
  { num: "02", title: "Project Research & Planning", desc: "We conduct market research and identify requirements. Detailed project plan and timeline are created." },
  { num: "03", title: "Design Phase", desc: "UI/UX design concepts are developed. We review designs with the customer and refine them based on feedback." },
  { num: "04", title: "Development Phase", desc: "The project is built according to the agreed plan. Regular updates and check-ins with the customer ensure it aligns with their vision." },
  { num: "05", title: "Testing & Refinement", desc: "We conduct thorough testing to ensure everything works seamlessly. Customer feedback is incorporated to fine-tune the product." },
  { num: "06", title: "Final Review & Launch", desc: "The customer reviews the final product. Once approved, it is launched and we provide post-launch support." }
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 max-w-5xl mx-auto px-6 relative z-10" ref={containerRef}>
      <div className="text-center mb-20">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">Our Approach</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">A systematic journey from concept to deployment.</p>
      </div>

      <div className="relative">
        {/* Connecting Line Background */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-[rgba(255,255,255,0.05)] -translate-x-1/2 rounded-full" />
        
        {/* Connecting Line Foreground (Animated) */}
        <motion.div 
          className="absolute left-6 md:left-1/2 top-0 w-1 bg-gradient-to-b from-[var(--color-indigo-glow)] to-[var(--color-cyan-neon)] -translate-x-1/2 rounded-full origin-top"
          style={{ height: lineHeight }}
        />

        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
              {/* Center Dot */}
              <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full bg-[var(--color-midnight)] border-4 border-[var(--color-indigo)] -translate-x-1/2 z-10 glow-indigo" />

              {/* Content Panel */}
              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? "md:pr-12 lg:pr-20 text-left md:text-right" : "md:pl-12 lg:pl-20 text-left"}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="glass p-6 rounded-2xl inline-block w-full"
                >
                  <span className="text-5xl font-syne font-bold text-[rgba(255,255,255,0.05)] absolute top-2 right-4 pointer-events-none">{step.num}</span>
                  <h3 className="font-syne text-xl font-bold mb-2 text-white relative z-10">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
