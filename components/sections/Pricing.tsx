"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const pricing = [
  {
    name: "Basic Grooming",
    price: "₹499+",
    description: "Essential care for the modern individual.",
    features: [
      "Precision Haircut",
      "Hair Wash & Conditioning",
      "Basic Styling",
      "Refreshing Beverage",
    ],
    popular: false,
  },
  {
    name: "Advanced Styling",
    price: "₹999+",
    description: "Refine your look with expert techniques.",
    features: [
      "Bespoke Haircut & Fade",
      "Beard Sculpting / Clean Shave",
      "Scalp Massage",
      "Luxury Hair Spa",
      "Signature Scent Application",
    ],
    popular: true,
  },
  {
    name: "Luxury Experience",
    price: "₹1999+",
    description: "The ultimate transformation package.",
    features: [
      "Master Stylist Consultation",
      "Full Hair & Beard Overhaul",
      "Premium Collagen Facial",
      "Deep Tissue Neck Massage",
      "Take-home Grooming Kit",
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Investment in Self
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            PREMIUM <span className="text-gradient">PRICING.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-[2.5rem] border ${
                plan.popular 
                  ? "bg-primary/5 border-primary/30 gold-glow" 
                  : "bg-white/5 border-white/10"
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2 uppercase tracking-tighter">{plan.name}</h3>
              <div className="text-4xl font-bold text-primary mb-4">{plan.price}</div>
              <p className="text-slate-400 text-sm mb-8 font-light italic">{plan.description}</p>
              
              <div className="space-y-4 mb-10 grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 items-start">
                    <Check className="text-primary w-5 h-5 shrink-0" />
                    <span className="text-sm font-light text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all ${
                plan.popular 
                  ? "bg-primary text-black hover:bg-white" 
                  : "bg-white/10 hover:bg-white/20 text-white"
              }`}>
                Choose Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
