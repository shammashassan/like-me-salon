"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Logo } from "@/components/Logo";
import { Menu, X } from "lucide-react";

const menuItems = [
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [menuState, setMenuState] = React.useState(false);
  const { scrollY } = useScroll();

  // The hero scroll sequence spans 2*vh pixels (the spacer div in Hero.tsx).
  // Blur/bg should only kick in once the section below fully overlaps the hero.
  // We use a lazy-computed ref so we always get the correct vh at mount time.
  const heroScrollEnd = typeof window !== "undefined" ? window.innerHeight * 2 : 1600;
  const blurStart = heroScrollEnd;       // start transitioning right at the overlap
  const blurEnd = heroScrollEnd + 200; // complete the transition over 200px

  const bgOpacity = useTransform(scrollY, [blurStart, blurEnd], [0, 0.85]);
  const blurValue = useTransform(scrollY, [blurStart, blurEnd], [0, 20]);
  const borderOpacity = useTransform(scrollY, [blurStart, blurEnd], [0, 0.08]);

  return (
    <header className="fixed top-0 left-0 right-0 z-100">
      <motion.nav
        style={{
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(0, 0, 0, ${v})`),
          backdropFilter: useTransform(blurValue, (v) => `blur(${v}px)`),
          borderColor: useTransform(borderOpacity, (v) => `rgba(255, 255, 255, ${v})`),
        }}
        className="border-b transition-all duration-500 ease-out"
      >
        <div className="mx-auto max-w-7xl px-6 transition-all duration-300">
          <div className="relative flex items-center justify-between py-4">
            {/* Logo Left */}
            <div className="flex-1 flex justify-start">
              <Link href="/" aria-label="home" className="flex items-center">
                <Logo />
              </Link>
            </div>

            {/* Desktop Menu Centered */}
            <div className="hidden lg:flex flex-2 justify-center">
              <ul className="flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em]">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-primary transition-colors duration-200"
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Empty space for balance/mobile menu */}
            <div className="flex-1 flex justify-end">
              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState === true ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 block cursor-pointer p-2.5 lg:hidden text-white"
              >
                {!menuState ? (
                  <Menu className="size-6 duration-200" />
                ) : (
                  <X className="size-6 duration-200 rotate-90" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuState && (
            <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-white/5 pb-10 pt-6 px-4">
              <ul className="flex flex-col items-center gap-8 text-xs font-bold uppercase tracking-[0.4em]">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuState(false)}
                      className="text-slate-400 hover:text-primary transition-all duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.nav>
    </header>
  );
};
