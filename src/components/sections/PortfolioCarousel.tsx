import React from 'react';
import { motion } from 'framer-motion';

interface PortfolioItem {
    id: number;
    image: string;
    title: string;
    category: string;
}

const portfolioItems: PortfolioItem[] = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1558655146-d09347e0b7a8?w=800&h=600&fit=crop',
        title: 'Moderný Brand Identity',
        category: 'Dizajn',
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
        title: 'Reklamné Bannery',
        category: 'Tlač',
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop',
        title: 'Firemné Vizitky',
        category: 'Dizajn',
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop',
        title: 'Reklamný Textil',
        category: 'Potlač',
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
        title: 'Produktová Fotografia',
        category: 'Fotografia',
    },
    {
        id: 6,
        image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=600&fit=crop',
        title: 'Nálepky a Polepy',
        category: 'Tlač',
    },
    {
        id: 7,
        image: 'https://images.unsplash.com/photo-1572375992501-4f0f235addaa?w=800&h=600&fit=crop',
        title: 'Veľkoformátová Tlač',
        category: 'Tlač',
    },
    {
        id: 8,
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop',
        title: 'Kalendáre a Diáre',
        category: 'Produkty',
    },
];

export const PortfolioCarousel: React.FC = () => {
    // Duplicate items for seamless infinite scroll
    const duplicatedItems = [...portfolioItems, ...portfolioItems];

    return (
        <section className="py-24 bg-neutral-50 overflow-hidden">
            <div className="container mx-auto px-6 mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                        Naše portfólio
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Pozrite si výber z našich realizovaných projektov
                    </p>
                </motion.div>
            </div>

            {/* Infinite Carousel */}
            <div className="relative">
                <motion.div
                    className="flex gap-6"
                    animate={{
                        x: [0, -100 * portfolioItems.length],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: 'loop',
                            duration: 30,
                            ease: 'linear',
                        },
                    }}
                >
                    {duplicatedItems.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="relative flex-shrink-0 w-[300px] md:w-[400px] h-[300px] group cursor-pointer"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <p className="text-amber-gold text-sm font-bold mb-1">
                                    {item.category}
                                </p>
                                <h3 className="text-white text-xl font-black tracking-tight">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* View More Button */}
            <div className="text-center mt-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <a
                        href="/portfolio"
                        className="inline-block px-8 py-4 bg-neutral-900 text-white font-bold hover:bg-neon-pink transition-colors duration-300"
                    >
                        Zobraziť celé portfólio
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
