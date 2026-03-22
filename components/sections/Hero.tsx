"use client";

import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ArrowDown, Scissors, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";

export function Hero() {
  const { scrollY } = useScroll();
  const [frame, setFrame] = useState(1);
  const lenis = useLenis();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const headingX = useTransform(scrollY, [0, 400], [0, 150]);
  const subHeadingX = useTransform(scrollY, [0, 400], [0, -150]);
  const buttonsY = useTransform(scrollY, [0, 400], [0, 100]);
  const floatingY = useTransform(scrollY, [0, 400], [0, -50]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [lenis]);

  useMotionValueEvent(scrollY, "change", (latestPixels) => {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, latestPixels / (vh * 2)));
    const newFrame = Math.round(progress * 239) + 1;
    setFrame(newFrame);
  });

  useEffect(() => {
    const preloadImages = async () => {
      for (let i = 1; i <= 240; i++) {
        const img = new Image();
        img.src = `/hero-sequence/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
        if (i % 10 === 0) {
          await new Promise(r => setTimeout(r, 10));
        }
      }
    };
    preloadImages();
  }, []);

  return (
    <>
      <section
        id="home"
        className="h-screen w-full overflow-hidden bg-background sticky top-0 z-0"
      >
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0 bg-background">
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-background/20 to-background z-20 pointer-events-none" />
          <img
            src={`/hero-sequence/ezgif-frame-${String(frame).padStart(3, '0')}.jpg`}
            alt="Hero background sequence"
            className="w-full h-full object-cover object-[25%_center]"
          />
        </div>

        {/* Content Wrapper for Scroll Animation */}
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 z-10 flex items-center justify-center lg:justify-end lg:pr-[6%]"
        >
          {/* Hero Content (Now Static) */}
          <div className="relative text-center lg:text-right px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center lg:justify-end gap-2 mb-6 pointer-events-none"
          >
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-primary text-xs uppercase tracking-[0.3em] font-bold">
              Est. 2024 • Modern Experience
            </span>
            <div className="h-px w-8 bg-primary/50" />
          </motion.div>

          <motion.div style={{ x: headingX }}>
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-4 text-white balance"
            >
              NOT JUST A <br />
              <span className="text-gradient">SALON.</span>
            </motion.h1>
          </motion.div>

          <motion.div style={{ x: subHeadingX }}>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-slate-300 max-w-2xl lg:ml-auto mb-10 font-light"
            >
              A Transformation Studio. For Men. Women. Kids. One Space. Infinite
              Styles.
            </motion.p>
          </motion.div>

          <motion.div
            style={{ y: buttonsY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 relative z-40"
          >
            <button 
              onClick={() => scrollToSection("contact")}
              className="bg-primary text-black px-10 py-4 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105 active:scale-95 text-sm uppercase tracking-widest blue-glow cursor-pointer"
            >
              Book Appointment
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="glass px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all text-sm uppercase tracking-widest border border-white/20 cursor-pointer"
            >
              Explore Services
            </button>
          </motion.div>
        </div>

        {/* Floating Elements (3D Feel) */}
        <motion.div
          style={{ opacity, y: floatingY }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-[5%] z-10 hidden lg:block"
        >
          <div className="glass p-6 rounded-3xl rotate-12">
            <Sparkles className="text-primary w-12 h-12" />
          </div>
        </motion.div>

        <motion.div
          style={{ opacity, y: floatingY }}
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-40 left-[10%] hidden lg:block"
        >
          <div className="glass p-6 rounded-3xl -rotate-12">
            <Scissors className="text-primary w-12 h-12" />
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-slate-500 font-bold">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="text-primary w-4 h-4" />
          </motion.div>
        </motion.div>
        
        </motion.div>
      </section>
      {/* Provides physical scrolling height to reveal the next section when finished */}
      <div className="h-screen w-full" />
    </>
  );
}
