import React from 'react';
import { motion } from 'framer-motion';
import { CategoryCard } from '../components/shop/CategoryCard';
import { Sparkles, Palette, FileText, Sticker, Shirt, Gift } from 'lucide-react';

// Import category images
import decorationsImg from '../assets/images/shop/shop_category_decorations_1770339371365.png';
import printImg from '../assets/images/shop/shop_category_print_1770339384234.png';
import stickersImg from '../assets/images/shop/shop_category_stickers_1770339414628.png';
import textileImg from '../assets/images/shop/shop_category_textile_1770339428879.png';
import promoImg from '../assets/images/shop/shop_category_promo_1770339441619.png';

export const ShopPage: React.FC = () => {
    const categories = [
        {
            title: 'Dekorácie',
            description: '3D nápisy na stenu, nálepky, betónové písmená, LED nápisy a ďalšie dekoračné prvky',
            icon: Palette,
            slug: 'dekoracie',
            gradient: 'from-neon-pink to-pink-600',
            image: decorationsImg,
        },
        {
            title: 'Tlačoviny',
            description: 'Kalendáre, diáre, plánovače, zakladače, plagáty a papierové foldery',
            icon: FileText,
            slug: 'tlacoviny',
            gradient: 'from-amber-gold to-orange-600',
            image: printImg,
        },
        {
            title: 'Nálepky & Etikety',
            description: 'Produktové nálepky, propagačné nálepky a personalizované etikety',
            icon: Sticker,
            slug: 'nalepky',
            gradient: 'from-azure-blue to-blue-600',
            image: stickersImg,
        },
        {
            title: 'Potlač Textilu',
            description: 'Tričká, mikiny, pracovné oblečenie s vlastnou potlačou',
            icon: Shirt,
            slug: 'textil',
            gradient: 'from-blue-violet to-purple-600',
            image: textileImg,
        },
        {
            title: 'Reklamné Predmety',
            description: 'Perá, termosky, reproduktory a ďalšie firemné darčeky + PDF katalógy',
            icon: Gift,
            slug: 'reklamne-predmety',
            gradient: 'from-blaze-orange to-red-600',
            image: promoImg,
        },
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-pink via-azure-blue to-blue-violet animate-pulse" />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-white/20"
                    >
                        <Sparkles size={20} className="text-amber-gold" />
                        <span className="text-white font-semibold">Kvalitné produkty pre vašu firmu</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white"
                    >
                        Náš{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-gold via-neon-pink to-azure-blue">
                            Obchod
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium"
                    >
                        Od dekorácií cez tlačoviny až po reklamné predmety.
                        <br />
                        Všetko na jednom mieste.
                    </motion.p>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Kategórie produktov
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Vyberte si kategóriu a objavte naše produkty
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {categories.map((category) => (
                            <CategoryCard
                                key={category.slug}
                                title={category.title}
                                description={category.description}
                                icon={category.icon}
                                slug={category.slug}
                                gradient={category.gradient}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-pink via-azure-blue to-blue-violet animate-pulse" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">
                            Nenašli ste, čo hľadáte?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Kontaktujte nás a spoločne nájdeme riešenie pre vaše potreby.
                        </p>
                        <a href="/kontakt">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-gradient-to-r from-amber-gold to-blaze-orange text-white font-bold text-lg px-12 py-4 shadow-2xl hover:shadow-amber-gold/50 transition-all"
                            >
                                Kontaktujte nás
                            </motion.button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
