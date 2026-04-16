"use client";

import { useState } from "react";

export default function AIShowcase() {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 relative z-10 overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">Intelligence, <span className="text-[var(--color-indigo-light)] drop-shadow-[0_0_10px_var(--color-indigo-glow)]">Amplified.</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">See how our AI-assisted workflows outperform traditional methods.</p>
      </div>

      <div className="w-full max-w-5xl mx-auto glass rounded-3xl h-[450px] overflow-hidden relative select-none">
        
        {/* Underneath: Manual Workflow */}
        <div className="absolute inset-0 bg-[#0A0A0B] p-10 flex flex-col justify-center grayscale text-gray-500">
          <div className="w-[300px]">
            <h3 className="font-syne text-3xl font-bold mb-6 opacity-40">Traditional Method</h3>
            <ul className="space-y-6 opacity-60 font-medium">
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-gray-500" /><span className="text-sm uppercase tracking-widest text-[11px]">Manual Coding</span></li>
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-gray-500" /><span className="text-sm uppercase tracking-widest text-[11px]">Weeks of human QA</span></li>
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-gray-500" /><span className="text-sm uppercase tracking-widest text-[11px]">Slow deployments</span></li>
            </ul>
          </div>
        </div>

        {/* On top: AI Workflow, revealed by slider */}
        <div 
          className="absolute inset-0 bg-[rgba(15,10,35,0.95)] p-10 flex flex-col justify-center items-end"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          {/* Subtle background glow effect over the covered side */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_rgba(124,58,237,0.15)_0%,_transparent_60%)] pointer-events-none" />
          
          <div className="w-[300px] text-left relative z-10 pr-4">
            <h3 className="font-syne text-3xl font-bold mb-6 gradient-text">AI Method</h3>
            <ul className="space-y-6 text-white font-medium pl-0">
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-[var(--color-cyan-neon)] shadow-[0_0_10px_var(--color-cyan-neon)]" /><span className="text-sm uppercase tracking-widest text-[11px]">AI-assisted architecture</span></li>
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-[var(--color-indigo-light)] shadow-[0_0_10px_var(--color-indigo-glow)]" /><span className="text-sm uppercase tracking-widest text-[11px]">Continuous AI testing</span></li>
              <li className="flex items-center space-x-3"><span className="w-2.5 h-2.5 rounded-full bg-[var(--color-cyan-neon)] shadow-[0_0_10px_var(--color-cyan-neon)]" /><span className="text-sm uppercase tracking-widest text-[11px]">Rapid iteration cycles</span></li>
            </ul>
          </div>
        </div>

        {/* The slider thumb/line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,1)] z-20 group group-hover:bg-cyan-300 transition-colors"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Draggable invis input overlay so users can drag easily on mobile & desktop */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 opacity-0 cursor-ew-resize h-full w-[150px] z-30"
          />
          <div className="w-10 h-10 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] flex items-center justify-center absolute group-hover:scale-110 transition-transform pointer-events-none">
            <div className="flex space-x-[2px]">
              <div className="w-[3px] h-4 bg-gray-400 rounded-full" />
              <div className="w-[3px] h-4 bg-gray-400 rounded-full" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
