import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
    id: number;
    quote: string;
    author: string;
    role: string;
    company: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        quote: 'Dizajn a Tlač nám vytvorili kompletnú vizuálnu identitu vrátane loga, vizitiek a webstránky. Profesionálny prístup a rýchla komunikácia.',
        author: 'Mária Kováčová',
        role: 'Majiteľka',
        company: 'Café Harmónia',
        rating: 5,
    },
    {
        id: 2,
        quote: 'Potrebovali sme veľkoformátovú tlač na výstavu. Výsledok prekonal naše očakávania. Odporúčame!',
        author: 'Peter Novák',
        role: 'Marketing Manager',
        company: 'TechSolutions s.r.o.',
        rating: 5,
    },
    {
        id: 3,
        quote: 'Sieťotlač na tričká pre náš tím vyšla perfektne. Farby sú živé a tlač vydrží aj po mnohých praniach.',
        author: 'Jana Svobodová',
        role: 'HR Koordinátorka',
        company: 'GreenEnergy',
        rating: 5,
    },
];

const clientLogos = [
    'TechHub Slovakia',
    'Café Harmónia',
    'GreenEnergy s.r.o.',
    'ART Studio',
    'FitZone Gym',
    'MediaPro Agency',
    'EcoMarket',
    'DriveMax',
];

export const SocialProof: React.FC = () => {
    // Duplicate logos for seamless loop
    const duplicatedLogos = [...clientLogos, ...clientLogos];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                        Čo o nás hovoria klienti
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Dôveruje nám viac ako 100+ spokojných zákazníkov
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="bg-neutral-50 p-8 relative border-2 border-neutral-100 hover:border-neon-pink transition-colors duration-300"
                        >
                            {/* Quote Icon */}
                            <div className="absolute -top-4 left-8 bg-neon-pink text-white w-10 h-10 flex items-center justify-center">
                                <Quote size={20} fill="currentColor" />
                            </div>

                            {/* Star Rating */}
                            <div className="flex gap-1 mb-4 mt-2">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill="#ffbe0b"
                                        stroke="#ffbe0b"
                                    />
                                ))}
                            </div>

                            {/* Quote Text */}
                            <p className="text-neutral-700 mb-6 leading-relaxed italic">
                                "{testimonial.quote}"
                            </p>

                            {/* Author Info */}
                            <div className="border-t-2 border-neutral-200 pt-4">
                                <p className="font-bold text-neutral-900 tracking-tight">
                                    {testimonial.author}
                                </p>
                                <p className="text-sm text-neutral-500">
                                    {testimonial.role}, {testimonial.company}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Client Logos Strip */}
                <div className="border-t-2 border-neutral-100 pt-16">
                    <p className="text-center text-sm font-bold text-neutral-400 uppercase tracking-widest mb-8">
                        Spoločnosti, s ktorými spolupracujeme
                    </p>

                    <div className="relative overflow-hidden">
                        <motion.div
                            className="flex gap-12"
                            animate={{
                                x: [0, -50 * clientLogos.length],
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: 'loop',
                                    duration: 20,
                                    ease: 'linear',
                                },
                            }}
                        >
                            {duplicatedLogos.map((logo, index) => (
                                <div
                                    key={`${logo}-${index}`}
                                    className="flex-shrink-0 w-[180px] h-[80px] flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
                                >
                                    <div className="text-center">
                                        <p className="font-black text-2xl text-neutral-400 hover:text-neutral-900 transition-colors tracking-tighter">
                                            {logo}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
