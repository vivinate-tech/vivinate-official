"use client";

import { useEffect, useRef } from "react";

export default function BackgroundBubbles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: -1000, y: -1000 };
    let isClicked = false;

    // Handle Resize
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    // Global Interaction Handlers
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    };
    const handleMouseOut = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    const handleClick = () => {
      isClicked = true;
      setTimeout(() => (isClicked = false), 150);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("click", handleClick);

    // Particle Setup
    // Use fewer particles on small screens to ensure layout performance
    const isMobile = width < 768;
    const particleDensity = isMobile ? 25000 : 15000; 
    const numParticles = Math.floor((width * height) / particleDensity);
    
    // Theme colors matching Neo-brutalist palette
    const colors = ["rgba(34, 211, 238, OPA)", "rgba(124, 58, 237, OPA)"];

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = -Math.random() * 0.8 - 0.1; // Float gently upwards
        
        const rawColor = colors[Math.floor(Math.random() * colors.length)];
        const opacity = Math.random() * 0.3 + 0.1; // Max 0.4 opacity for subtlety
        this.color = rawColor.replace("OPA", opacity.toString());
      }

      update() {
        // Natural movement forward
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen safely
        if (this.y < -50) {
          this.y = height + 50;
          this.x = Math.random() * width;
        }
        if (this.x < -50) this.x = width + 50;
        if (this.x > width + 50) this.x = -50;

        // Interaction (Repel / Burst)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = isClicked ? 250 : 100; // Radius expands on click

        if (distance < maxDistance) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (maxDistance - distance) / maxDistance;
          // Subtly push elements away; burst hard on click
          const pushForce = isClicked ? force * 10 : force * 1.5; 

          this.x -= forceDirectionX * pushForce;
          this.y -= forceDirectionY * pushForce;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = window.requestAnimationFrame(animate);
    };
    animate();

    // Context Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("click", handleClick);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-20] pointer-events-none opacity-80"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
