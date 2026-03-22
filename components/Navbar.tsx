"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Menu, X } from "lucide-react";
import React from "react";

const menuItems = [
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [menuState, setMenuState] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        data-state={menuState && "active"}
        className="bg-background/20 border-b border-white/5 backdrop-blur-2xl"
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
      </nav>
    </header>
  );
};
