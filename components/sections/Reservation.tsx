"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Calendar, User, Scissors } from "lucide-react";

export function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass-dark rounded-[3rem] border border-white/5 overflow-hidden flex flex-col lg:flex-row gold-glow">
          {/* Form Side */}
          <div className="flex-1 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-white/5">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
                    Reservation
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-none">
                    START YOUR <br />
                    <span className="text-gradient">JOURNEY.</span>
                  </h2>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-4">Your Name</label>
                        <input className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:border-primary outline-none transition-all" placeholder="John Doe" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-4">Email Address</label>
                        <input className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:border-primary outline-none transition-all" placeholder="john@example.com" type="email" required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-4">Service Type</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:border-primary outline-none transition-all appearance-none text-slate-400">
                          <option>Signature Cut</option>
                          <option>Color & Style</option>
                          <option>Facial & Grooming</option>
                          <option>The Works</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-4">Preferred Artist</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-sm focus:border-primary outline-none transition-all appearance-none text-slate-400">
                          <option>Marco V. (Master Barber)</option>
                          <option>Elena S. (Creative Director)</option>
                          <option>Julian R. (Skin Specialist)</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="w-full bg-primary text-black py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-white transition-all transform hover:scale-[1.02] gold-glow">
                      Book Appointment
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 gold-glow">
                    <CheckCircle2 className="text-primary w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 uppercase tracking-tighter">TRANSFORMATION CONFIRMED.</h3>
                  <p className="text-slate-400 font-light mb-10 max-w-sm mx-auto">
                    Thank you, your session with <span className="text-white font-bold">Marco V.</span> for a <span className="text-white font-bold">Signature Cut</span> has been scheduled. We've sent the details to your email.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary font-bold uppercase tracking-[0.2em] text-xs hover:text-white transition-colors"
                  >
                    Schedule Another session
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Info Side */}
          <div className="lg:w-80 p-8 md:p-12 bg-primary/5 flex flex-col justify-between">
            <div className="space-y-12">
               <div>
                  <h4 className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-6"><Calendar className="w-4 h-4" /> Hours</h4>
                  <div className="space-y-2 text-sm font-light text-slate-300">
                    <div className="flex justify-between"><span>Mon - Fri</span> <span>9am - 9pm</span></div>
                    <div className="flex justify-between"><span>Sat - Sun</span> <span>10am - 6pm</span></div>
                  </div>
               </div>
               <div>
                  <h4 className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-6"><User className="w-4 h-4" /> Consultation</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Early consultations are recommended for complex coloring and styling requests.</p>
               </div>
               <div>
                  <h4 className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-6"><Scissors className="w-4 h-4" /> Location</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">123 Luxury Avenue, Beverly Hills, CA 90210</p>
               </div>
            </div>
            <div className="mt-12 text-center grayscale opacity-20 hidden lg:block">
              <span className="text-5xl font-black italic tracking-tighter">LIKE ME</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
