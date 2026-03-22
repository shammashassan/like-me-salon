"use client";

import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useEffect, useCallback, useRef } from "react";
import { ArrowDown, Scissors, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";

export function Hero() {
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const headingX = useTransform(scrollY, [0, 400], [0, 150]);
  const subHeadingX = useTransform(scrollY, [0, 400], [0, -150]);
  const buttonsY = useTransform(scrollY, [0, 400], [0, 100]);
  const floatingY = useTransform(scrollY, [0, 400], [0, -50]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(1);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [lenis]);

  useEffect(() => {
    let isCancelled = false;
    const images: HTMLImageElement[] = [];
    imagesRef.current = images;

    const drawFrame = (frameIndex: number) => {
      if (!canvasRef.current || !images[frameIndex]) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = images[frameIndex];
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = rect.width * dpr;
      const displayHeight = rect.height * dpr;

      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
      }

      // Mimic object-cover object-[25%_center]
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;

      let drawWidth, drawHeight, drawX, drawY;

      if (canvasRatio > imgRatio) {
        // Canvas is wider than image: scale to width
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      } else {
        // Image is wider than canvas: scale to height
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        drawY = 0;
        // align image: on mobile (portrait) shift a bit more to left (15%), desktop stays at 25%
        const isMobile = canvas.width < canvas.height; // portrait = mobile
        const anchor = isMobile ? 0.35 : 0.25;
        drawX = (canvas.width * anchor) - (drawWidth * anchor);
      }

      // Instead of clearRect, we completely overwrite the image dimensions anyway.
      // But clearing helps with transparent edge cases just in case
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // Attach to global for access inside motion event without re-dependency
    (window as any).__heroDrawFrame = drawFrame;

    const loadImages = async () => {
      // Create a priority array: load every 5th frame first for a "low res" pass
      // This way if they scroll fast, they get at least some frames loaded.
      const priorityFrames: number[] = [];
      const normalFrames: number[] = [];
      for (let i = 1; i <= 240; i++) {
        if (i % 5 === 0 || i === 1 || i === 240) {
          priorityFrames.push(i);
        } else {
          normalFrames.push(i);
        }
      }

      const loadImg = (i: number) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = `/hero-sequence/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
          img.onload = () => { images[i] = img; resolve(null); };
          img.onerror = () => resolve(null); // Continue on error
        });
      };

      // Load priority frames in batches of 4 to prevent network clogging
      for (let i = 0; i < priorityFrames.length; i += 4) {
        if (isCancelled) return;
        await Promise.all(priorityFrames.slice(i, i + 4).map(loadImg));
        // Optional: update the view if new useful frame comes in during initial load
        (window as any).__heroDrawFrame?.(frameRef.current);
      }

      // Load rest in batches of 4
      for (let i = 0; i < normalFrames.length; i += 4) {
        if (isCancelled) return;
        await Promise.all(normalFrames.slice(i, i + 4).map(loadImg));
        (window as any).__heroDrawFrame?.(frameRef.current);
      }
    };

    loadImages();

    const onResize = () => requestAnimationFrame(() => drawFrame(frameRef.current));
    window.addEventListener("resize", onResize);

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", onResize);
      delete (window as any).__heroDrawFrame;
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latestPixels) => {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, latestPixels / (vh * 2)));
    const newFrame = Math.round(progress * 239) + 1;

    frameRef.current = newFrame;

    if ((window as any).__heroDrawFrame) {
      // Find the closest loaded frame looking backwards
      let targetFrame = newFrame;
      const images = imagesRef.current;

      while (targetFrame > 1 && !images[targetFrame]) {
        targetFrame--; // Fallback to last loaded frame
      }

      requestAnimationFrame(() => {
        if (images[targetFrame]) {
          (window as any).__heroDrawFrame(targetFrame);
        }
      });
    }
  });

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
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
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
