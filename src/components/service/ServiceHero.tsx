import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '../ui/Button';

interface ServiceHeroProps {
    title: string;
    subtitle: string;
    description: string;
    gradientFrom: string;
    gradientTo: string;
    icon: React.ElementType;
}

export const ServiceHero: React.FC<ServiceHeroProps> = ({
    title,
    subtitle,
    description,
    gradientFrom,
    gradientTo,
    icon: Icon,
}) => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={heroRef}
            className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"
        >
            {/* Animated Background */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 opacity-20"
            >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} animate-pulse`} />
            </motion.div>

            {/* Hero Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 container mx-auto px-6 text-center"
            >
                {/* Icon Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${gradientFrom} ${gradientTo} mb-6`}
                >
                    <Icon size={40} className="text-white" />
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-amber-gold text-sm font-bold uppercase tracking-wider mb-4"
                >
                    {subtitle}
                </motion.p>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white"
                >
                    {title}
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium"
                >
                    {description}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a href="#cennik">
                        <Button size="lg" variant="primary" className="text-lg px-12">
                            Pozrieť cenník
                        </Button>
                    </a>
                    <a href="/kontakt">
                        <Button size="lg" variant="outline" className="text-lg px-12 bg-white/90">
                            Nezáväzná ponuka
                        </Button>
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
};
