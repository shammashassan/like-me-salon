"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Users, Gem } from "lucide-react";

const reasons = [
  {
    title: "Expert Stylists",
    description: "Masters of their craft with decades of collective experience.",
    icon: Users,
  },
  {
    title: "Premium Products",
    description: "Only the finest organic and luxury brands touch your skin and hair.",
    icon: Gem,
  },
  {
    title: "Hygienic Environment",
    description: "Medical-grade sterilization for your peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "Personalized Styling",
    description: "Consultations that deep-dive into your identity and preferences.",
    icon: Zap,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background relative flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
            <motion.span
              className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Beyond the Mirror
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 max-w-lg leading-tight">
              WHY CHOOSE <br />
              <span className="text-gradient">LIKE ME?</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center">
                    <reason.icon className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{reason.title}</h4>
                    <p className="text-slate-400 text-sm font-light">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Decorative Image/Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block relative"
          >
             <div className="absolute -inset-10 border-2 border-primary/20 rounded-[4rem] -z-10" />
             <div className="w-full aspect-square bg-[#111] rounded-[3rem] overflow-hidden gold-glow border border-primary/20 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
                  alt="Salon Experience" 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10">
                  <p className="text-4xl font-bold tracking-tighter italic opacity-30">EST. 2024</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
