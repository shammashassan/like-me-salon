"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";

export function Transformation() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            The Transformation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            SEE THE <span className="text-gradient">DIFFERENCE.</span>
          </motion.h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light">
            Slide to reveal the art of transformation. Experience the precision
            and style that defines LIKE ME.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          className="relative aspect-video max-w-5xl mx-auto rounded-[3rem] overflow-hidden cursor-ew-resize border border-white/10 gold-glow select-none"
        >
          {/* Before Image */}
          <div className="absolute inset-0 grayscale contrast-125">
             <img src="/difference/before.jpeg" alt="Before" className="w-full h-full object-cover" />
             <div className="absolute top-10 left-10 glass px-6 py-2 rounded-full text-xs font-bold tracking-[0.3em] uppercase">Before</div>
          </div>

          {/* After Image */}
          <div 
            className="absolute inset-0 overflow-hidden" 
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
             <img src="/difference/after.png" alt="After" className="w-full h-full object-cover" />
             <div className="absolute top-10 right-10 bg-primary/80 backdrop-blur px-6 py-2 rounded-full text-xs font-bold tracking-[0.3em] uppercase text-black">After</div>
          </div>

          {/* Slider Line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-primary z-20"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center p-2 gold-glow">
                <div className="flex gap-1">
                    <div className="w-1 h-4 bg-black rounded-full" />
                    <div className="w-1 h-4 bg-black rounded-full" />
                </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
