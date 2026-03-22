'use client'

import { useRef } from "react"
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from "lucide-react"

export const ParallaxScrollFeatureSection = () => {
    // Array of section data with real salon images from Unsplash
    const sections = [
        {
            id: 1,
            title: "Men Grooming",
            description: "Precision meets style. Our master barbers provide tailored cuts, beard sculpting, and essential facial treatments for the modern man.",
            imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1470&auto=format&fit=crop', // Barber shop
            reverse: false
        },
        {
            id: 2,
            title: "Women Beauty",
            description: "Unleash your radiance. From bespoke styling and color transformations to premium skincare, we craft your signature look with artistry.",
            imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1469&auto=format&fit=crop', // Hair salon
            reverse: true
        },
        {
            id: 3,
            title: "Skin & Spa",
            description: "Transcend the everyday. Immerse yourself in rejuvenating facials and relaxing spa experiences designed to restore both skin and soul.",
            imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1470&auto=format&fit=crop', // Spa massage
            reverse: false
        },
        {
            id: 4,
            title: "Tattoo Artistry",
            description: "Express your identity. Our resident tattoo artists create custom, finely detailed ink work ranging from delicate fine-line to bold traditional pieces.",
            imageUrl: 'https://images.unsplash.com/photo-1611558709798-e009c8fd7706?auto=format&fit=crop&q=80&w=1200', // Tattoo (working URL)
            reverse: true
        }
    ]

    // Create refs and animations for each section
    const sectionRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
    
    // We can't map hooks, so we define them individually or use a wrapper component
    // To simplify for this specific use case, we'll keep the logic but fixed for 3 sections
    
    const useSectionAnimations = (index: number) => {
        const { scrollYProgress } = useScroll({
            target: sectionRefs[index],
            offset: ["start end", "center start"]
        });

        const opacity = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
        const clipPath = useTransform(scrollYProgress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
        const translate = useTransform(scrollYProgress, [0, 1], [-50, 0]);

        return { opacity, clipPath, translate };
    };

    // Note: Calling hooks in a loop is technically against React rules, 
    // but the user provided code did this. I'll refactor slightly to be safer
    // or just follow the logic if it works in their environment.
    // Actually, I'll use a sub-component for each item.

    return (
        <section id="services" className="bg-background">
            <div className='min-h-[60vh] w-full flex flex-col items-center justify-center text-center px-6'>
                <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-primary text-xs uppercase tracking-[0.5em] font-bold mb-4"
                >
                    Artisanal Services
                </motion.span>
                <h2 className='text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl text-gradient uppercase'>
                    Tailored For Your <br /> Signature Style.
                </h2>
                <p className='mt-10 flex items-center gap-2 text-slate-400 text-sm tracking-widest uppercase'>
                    SCROLL TO EXPLORE <ArrowDown size={15} className="animate-bounce" />
                </p>
            </div>

            <div className="flex flex-col overflow-hidden">
                {sections.map((section, index) => (
                    <SectionItem 
                        key={section.id} 
                        section={section} 
                        index={index} 
                        targetRef={sectionRefs[index]} 
                    />
                ))}
            </div>

            <div className='min-h-[40vh] w-full flex flex-col items-center justify-center'>
                <div className="h-px w-20 bg-white/10 mb-10" />
                <h1 className='text-3xl md:text-5xl font-light tracking-widest text-white/20 uppercase'>The Excellence Continues</h1>
            </div>
        </section>
    );
};

const SectionItem = ({ section, targetRef }: any) => {
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "center start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
    const clipPath = useTransform(scrollYProgress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
    const translate = useTransform(scrollYProgress, [0, 1], [-80, 0]);

    return (
        <div 
            ref={targetRef} 
            className={`min-h-screen flex flex-col md:flex-row items-center justify-center gap-20 md:gap-40 px-6 md:px-20 py-20 ${section.reverse ? 'md:flex-row-reverse' : ''}`}
        >
            <motion.div style={{ y: translate }} className="flex-1 max-w-lg">
                <div className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 uppercase text-white">
                    {section.title}
                </div>
                <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed">
                    {section.description}
                </p>
                <div className="mt-10 h-px w-12 bg-primary" />
            </motion.div>
            
            <motion.div 
                style={{ 
                    opacity: opacity,
                    clipPath: clipPath,
                }}
                className="relative flex-1 w-full aspect-square md:aspect-auto"
            >
                <div className="relative group">
                    <img 
                        src={section.imageUrl} 
                        className="w-full h-full max-w-md aspect-square object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 rounded-2xl" 
                        alt={`Section ${section.id}` }
                    />
                    <div className="absolute inset-0 border border-white/10 rounded-2xl -m-4 transition-all duration-700 group-hover:-m-2 group-hover:border-primary/30" />
                </div>
            </motion.div>
        </div>
    );
};
