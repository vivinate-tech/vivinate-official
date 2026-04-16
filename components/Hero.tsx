"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useFadeInUp } from "@/hooks/useFadeInUp";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import WaterRipple from "./WaterRipple";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!headingRef.current) return;

    gsap.fromTo(
      headingRef.current.children,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Orbs */}
      <WaterRipple />
      <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-[var(--color-indigo)] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-float pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-[var(--color-cyan)] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left: Typography & CTA */}
        <div className="flex flex-col items-start space-y-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={useFadeInUp(0)}
            className="px-4 py-2 rounded-full glass inline-flex items-center space-x-2"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-cyan-neon)] animate-pulse" />
            <span className="text-sm font-medium tracking-wide">Built for Next: Where Ideas Meet Innovation</span>
          </motion.div>

          <h1
            ref={headingRef}
            className="font-syne text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
          >
            <span style={{ display: 'inline-block', opacity: 0 }}>Em<span className="text-red-500 saturate-150">powering</span> </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', opacity: 0 }} className="whitespace-nowrap">
              <svg 
                className="mr-[0.1em]"
                style={{ height: '0.75em', width: 'auto' }}
                viewBox="0 0 100 100" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Left Side */}
                <polygon points="0,0 30,0 50,44.4 50,100 45,100" fill="#FFFFFF" />
                {/* Right Side */}
                <polygon points="100,0 70,0 50,44.4 50,100 55,100" fill="#0B82C5" />
              </svg>
              <span>isionaries. </span>
            </span>
            <span style={{ display: 'inline-block', opacity: 0 }}>Engineering </span>
            <span style={{ display: 'inline-block', opacity: 0 }}>Digital </span>
            <span style={{ display: 'inline-block', opacity: 0 }}>Brilliance.</span>
          </h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={useFadeInUp(0.6)}
            className="text-lg text-gray-400 max-w-xl leading-relaxed"
          >
            Vivinate accelerates speed-to-value by combining design-led digital engineering with intelligent AI solutions, enabling businesses and professionals to deliver scalable innovation, measurable outcomes, and exceptional customer experiences.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={useFadeInUp(0.8)}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Link
              href="/#contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-indigo)] to-blue-600 hover:from-[var(--color-indigo-glow)] hover:to-blue-500 transition-all font-medium glow-indigo text-white"
            >
              Request Free Consultation
            </Link>
            <Link
              href="/#services"
              className="px-8 py-4 rounded-full glass hover:bg-[rgba(255,255,255,0.1)] transition-colors font-medium text-white"
            >
              Explore Our Capabilities
            </Link>
          </motion.div>
          
          {/* Mobile Video Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={useFadeInUp(1.0)}
            className="w-full relative aspect-[3/4] md:hidden rounded-2xl overflow-hidden glass border-[var(--color-indigo-glow)] glow-indigo mt-4"
          >
            <video
              src="/Visualizing_Intelligence_and_Progress.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-75 mix-blend-screen"
            />
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(var(--color-cyan) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />
          </motion.div>
        </div>

        {/* Right: 3D Floating Card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={useFadeInUp(0.4)}
          className="relative lg:h-[600px] flex justify-center items-center perspective-1000 hidden md:flex"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        >
          <motion.div
            className="w-full max-w-md aspect-[4/5] glass border-[var(--color-indigo-glow)] rounded-3xl relative overflow-hidden flex flex-col p-8 glow-indigo"
            animate={{
              rotateY: mousePos.x * 20,
              rotateX: -mousePos.y * 20,
              rotateZ: 0
            }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl rounded-b-none">
              <video
                src="/Visualizing_Intelligence_and_Progress.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-75 mix-blend-screen"
              />
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(var(--color-cyan) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />
            </div>
            {/* Inner Content */}
            <div className="relative z-10 flex-grow flex flex-col justify-between" style={{ transform: "translateZ(30px)" }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-indigo)] to-[var(--color-cyan)] p-0.5 animate-pulse-glow">
                <div className="w-full h-full bg-[var(--color-midnight)] rounded-[14px] flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-white opacity-50" />
                </div>
              </div>

              <div>
                <h3 className="font-syne text-3xl font-bold mb-2 gradient-text">Digital Brilliance</h3>
                <p className="text-gray-400">Architecting modern solutions for tomorrow&apos;s visionaries.</p>
              </div>
            </div>

            {/* Shiny overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-[rgba(255,255,255,0.1)] to-transparent"
              style={{
                x: mousePos.x * -100,
                y: mousePos.y * -100,
              }}
            />
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={useFadeInUp(1.2)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-syne">Scroll</span>
        <ArrowDown className="w-4 h-4 text-gray-500 animate-bounce" />
      </motion.div>
    </section>
  );
}
