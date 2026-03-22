"use client";

import { motion } from "framer-motion";
import { Scissors, User, Baby, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Men Grooming",
    description: "Precision cuts, beard sculpting, and facial treatments.",
    icon: User,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Women Beauty",
    description: "Bespoke styling, coloring, and premium skincare.",
    icon: Sparkles,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Kids Styling",
    description: "Gentle cuts for the little ones in a fun environment.",
    icon: Baby,
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Skin & Spa",
    description: "Rejuvenating facials and relaxing spa experiences.",
    icon: Scissors,
    color: "from-orange-500/20 to-yellow-500/20",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Artisanal Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            TAILORED FOR YOUR <br />
            <span className="text-gradient">SIGNATURE STYLE.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl font-light"
          >
            Precision meets modern in every cut, stroke, and treatment we offer.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl`}
              />
              <div className="glass-dark p-8 rounded-3xl border border-white/5 group-hover:border-primary/30 transition-all duration-300 relative h-full flex flex-col items-start">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="text-primary w-7 h-7 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 font-light mb-8 grow">
                  {service.description}
                </p>
                <button className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group/btn hover:gap-4 transition-all">
                  View Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
