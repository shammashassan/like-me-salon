"use client";

import { motion } from "framer-motion";
import { Scissors, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center gold-glow">
                <Scissors className="text-black w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-gradient">
                LIKE ME
              </span>
            </Link>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xs">
              Not Just a Salon. A Transformation Studio. Elevating the standard of luxury grooming for Men, Women, and Kids.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors cursor-pointer"><Instagram className="w-4 h-4" /></div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors cursor-pointer"><Twitter className="w-4 h-4" /></div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors cursor-pointer"><Linkedin className="w-4 h-4" /></div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Services", "Pricing", "Team", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-slate-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <MapPin className="text-primary w-5 h-5 shrink-0" />
                <span className="text-slate-400 text-sm font-light">123 Luxury Avenue, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="text-primary w-5 h-5 shrink-0" />
                <span className="text-slate-400 text-sm font-light">+1 (555) 000-LIKE</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="text-primary w-5 h-5 shrink-0" />
                <span className="text-slate-400 text-sm font-light">studio@likeme.salon</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-8">The Gazette</h4>
            <p className="text-slate-400 text-sm font-light mb-6">Subscribe for exclusive styling invitations and transformation updates.</p>
            <div className="relative">
              <input className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:border-primary outline-none transition-all placeholder:text-slate-700" placeholder="Your Email" />
              <button className="absolute right-2 top-2 bottom-2 bg-primary text-black px-6 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">© 2024 LIKE ME Salon. All Rights Reserved.</p>
           <div className="flex gap-8">
              <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Terms of Service</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
