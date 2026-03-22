"use client";

import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin } from "lucide-react";

const artisans = [
  {
    name: "Marco V.",
    role: "Master Barber",
    specialty: "Specializes in Precision Fades & Beard Art.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    name: "Elena S.",
    role: "Creative Director",
    specialty: "Specializes in Balayage & Editorial Styling.",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=1200",
  },
  {
    name: "Julian R.",
    role: "Skin Specialist",
    specialty: "Specializes in Advanced Hydrafacials.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1200",
  },
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            The Artisans
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            MASTERED BY <span className="text-gradient">HANDS.</span>
          </motion.h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light">
            Our curators of style are ready to help you discover your new
            aesthetic.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {artisans.map((artisan, index) => (
            <motion.div
              key={artisan.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="aspect-3/4 rounded-[2.5rem] overflow-hidden border border-white/10 relative">
                <img
                  src={artisan.image}
                  alt={artisan.name}
                  className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110 group-hover:brightness-90"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-80" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold mb-1">{artisan.name}</h3>
                  <div className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-3">
                    {artisan.role}
                  </div>
                  <p className="text-slate-400 text-sm font-light italic opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {artisan.specialty}
                  </p>
                  
                  <div className="flex gap-4 mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                    <Instagram className="w-4 h-4 text-white hover:text-primary cursor-pointer" />
                    <Twitter className="w-4 h-4 text-white hover:text-primary cursor-pointer" />
                    <Linkedin className="w-4 h-4 text-white hover:text-primary cursor-pointer" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
