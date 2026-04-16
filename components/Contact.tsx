"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Send } from "lucide-react";

export default function Contact() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "", email: "", services: [] as string[], budget: "Starter", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const toggleService = (srv: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(srv) 
        ? prev.services.filter(s => s !== srv)
        : [...prev.services, srv]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 max-w-4xl mx-auto px-6 relative z-10">
      <div className="glass p-10 md:p-16 rounded-3xl glow-indigo border border-[var(--color-indigo)] relative overflow-hidden bg-[rgba(10,10,11,0.8)]">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.15)_0%,_transparent_70%)]" />

        {submitted ? (
          <div className="text-center py-20 relative z-10">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400">
              <Check className="w-10 h-10" />
            </div>
            <h3 className="font-syne text-3xl font-bold mb-4">Request Sent</h3>
            <p className="text-gray-400">We&apos;ll be in touch within 24 hours.</p>
          </div>
        ) : (
          <div className="relative z-10 text-center">
            <div className="flex justify-center space-x-3 mb-12">
              {[1, 2, 3].map(s => (
                <div key={s} className={`w-12 h-1.5 rounded-full transition-colors duration-500 ${step >= s ? "bg-[var(--color-cyan-neon)] shadow-[0_0_8px_var(--color-cyan-neon)]" : "bg-[rgba(255,255,255,0.1)]"}`} />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="font-syne text-3xl md:text-4xl font-bold mb-8">What&apos;s your name?</h3>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-transparent border-b-2 border-gray-600 focus:border-[var(--color-cyan-neon)] px-4 py-4 text-center text-2xl font-syne text-white placeholder-gray-600 outline-none transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-b-2 border-gray-600 focus:border-[var(--color-cyan-neon)] px-4 py-4 text-center text-2xl font-syne text-white placeholder-gray-600 outline-none transition-colors mt-6"
                  />
                  <div className="pt-8">
                    <button 
                      onClick={nextStep}
                      disabled={!formData.name || !formData.email}
                      className="px-8 py-4 rounded-full bg-[var(--color-indigo)] disabled:opacity-50 hover:bg-[var(--color-indigo-glow)] transition-colors inline-flex items-center text-white font-medium shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)]"
                    >
                      Next Step <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="font-syne text-3xl md:text-4xl font-bold mb-8">What do you need?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {["Design", "Development", "Marketing", "Social Media", "eCommerce", "Support"].map(srv => {
                      const isSelected = formData.services.includes(srv);
                      return (
                        <button
                          key={srv}
                          onClick={() => toggleService(srv)}
                          className={`p-4 rounded-xl border transition-all text-sm font-medium ${isSelected ? "border-[var(--color-cyan-neon)] bg-[rgba(34,211,238,0.1)] text-white shadow-[0_0_10px_rgba(34,211,238,0.2)]" : "border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white"}`}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                  <div className="pt-8 flex justify-center space-x-4">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full glass hover:bg-[rgba(255,255,255,0.1)] transition-colors text-white font-medium">Back</button>
                    <button 
                      onClick={nextStep}
                      disabled={formData.services.length === 0}
                      className="px-8 py-4 rounded-full bg-[var(--color-indigo)] disabled:opacity-50 hover:bg-[var(--color-indigo-glow)] transition-colors inline-flex items-center text-white font-medium shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)]"
                    >
                      Next Step <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8 text-left"
                >
                  <h3 className="font-syne text-3xl md:text-4xl font-bold mb-8 text-center">Tell us more.</h3>
                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 uppercase tracking-widest font-syne font-semibold">Budget Range</label>
                    <div className="flex space-x-2 p-1 bg-[rgba(255,255,255,0.05)] rounded-full border border-gray-800">
                      {["Starter", "Growth", "Enterprise"].map(budget => (
                        <button
                          key={budget}
                          onClick={() => setFormData({...formData, budget})}
                          className={`flex-1 py-3 rounded-full text-sm font-medium transition-colors ${formData.budget === budget ? "bg-[var(--color-indigo)] text-white shadow-[0_0_10px_rgba(124,58,237,0.5)]" : "text-gray-400 hover:text-white"}`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2 uppercase tracking-widest font-syne font-semibold">Message</label>
                    <textarea 
                      rows={4}
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-[rgba(0,0,0,0.3)] border border-gray-700 focus:border-[var(--color-cyan-neon)] rounded-xl px-6 py-4 text-white placeholder-gray-600 outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-4 flex justify-center space-x-4">
                    <button onClick={prevStep} className="px-8 py-4 rounded-full glass hover:bg-[rgba(255,255,255,0.1)] transition-colors text-white font-medium">Back</button>
                    <button 
                      onClick={handleSubmit}
                      disabled={!formData.message}
                      className="px-8 py-4 rounded-full bg-[var(--color-cyan)] text-[var(--color-midnight)] disabled:opacity-50 hover:bg-[var(--color-cyan-neon)] transition-colors inline-flex items-center font-bold shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:shadow-[0_0_25px_rgba(34,211,238,0.7)]"
                    >
                      Send Request <Send className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
