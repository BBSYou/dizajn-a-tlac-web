import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ui/ProjectCard';
import { Sparkles } from 'lucide-react';

// Import placeholder images
import logoDesign from '../assets/images/portfolio/portfolio_logo_design_1770337195971.png';
import product3D from '../assets/images/portfolio/portfolio_3d_product_1770337211355.png';
import businessCards from '../assets/images/portfolio/portfolio_business_cards_1770337223808.png';
import bannerPrint from '../assets/images/portfolio/portfolio_banner_print_1770337238154.png';
import websiteDesign from '../assets/images/portfolio/portfolio_website_design_1770337264537.png';
import socialMedia from '../assets/images/portfolio/portfolio_social_media_1770337278607.png';
import packagingDesign from '../assets/images/portfolio/portfolio_packaging_design_1770337292407.png';
import brochureDesign from '../assets/images/portfolio/portfolio_brochure_design_1770337306882.png';

type Category = 'Všetko' | 'Dizajn' | 'Tlač' | 'Marketing';

interface Project {
    id: number;
    title: string;
    category: 'Dizajn' | 'Tlač' | 'Marketing';
    imageSrc: string;
    client?: string;
    description?: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: 'Modern Analytics - Firemná Identita',
        category: 'Dizajn',
        imageSrc: logoDesign,
        client: 'Modern Analytics',
        description: 'Kompletná firemná identita vrátane loga, vizitiek a brand manuálu.',
    },
    {
        id: 2,
        title: 'Luna Glow - 3D Produktová Vizualizácia',
        category: 'Dizajn',
        imageSrc: product3D,
        client: 'Luna Glow Cosmetics',
        description: 'Fotorealistická 3D vizualizácia kozmetického produktu pre e-shop.',
    },
    {
        id: 3,
        title: 'Alistair & Co - Luxusné Vizitky',
        category: 'Tlač',
        imageSrc: businessCards,
        client: 'Alistair & Co Law Firm',
        description: 'Prémiové vizitky so zlatou ražbou a embosovaným logom.',
    },
    {
        id: 4,
        title: 'Adventure Awaits - Billboardová Kampaň',
        category: 'Tlač',
        imageSrc: bannerPrint,
        client: 'Travel Agency',
        description: 'Veľkoformátová tlač pre outdoorovú reklamú kampaň.',
    },
    {
        id: 5,
        title: 'Modern Web Solutions - Webstránka',
        category: 'Marketing',
        imageSrc: websiteDesign,
        client: 'Tech Startup',
        description: 'Responzívna webstránka s moderným dizajnom a plnou funkčnosťou.',
    },
    {
        id: 6,
        title: 'Social Media Campaign - Grafiky',
        category: 'Marketing',
        imageSrc: socialMedia,
        client: 'Digital Marketing Agency',
        description: 'Séria grafík pre Instagram a Facebook kampane.',
    },
    {
        id: 7,
        title: 'Aura - Prémiový Packaging',
        category: 'Dizajn',
        imageSrc: packagingDesign,
        client: 'Aura Skincare',
        description: 'Luxusný dizajn obalu s holografickými efektami.',
    },
    {
        id: 8,
        title: 'Sustainable Innovation - Katalóg',
        category: 'Tlač',
        imageSrc: brochureDesign,
        client: 'Environmental Company',
        description: 'Profesionálny firemný katalóg s moderným layoutom.',
    },
];

export const PortfolioPage: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('Všetko');

    const categories: Category[] = ['Všetko', 'Dizajn', 'Tlač', 'Marketing'];

    const filteredProjects =
        activeCategory === 'Všetko'
            ? projects
            : projects.filter((project) => project.category === activeCategory);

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
                        <span className="text-white font-semibold">Naše najlepšie projekty</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white"
                    >
                        Portfólio{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-gold via-neon-pink to-azure-blue">
                            úspešných
                        </span>
                        <br />
                        projektov
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium"
                    >
                        Pozrite si našu prácu a presvedčte sa o kvalite našich služieb
                    </motion.p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-12 bg-neutral-50 border-b-2 border-neutral-100 sticky top-16 z-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-8 py-3 font-bold text-lg transition-all duration-300 ${activeCategory === category
                                    ? 'bg-gradient-to-r from-neon-pink to-azure-blue text-white shadow-lg'
                                    : 'bg-white text-neutral-700 border-2 border-neutral-200 hover:border-neutral-900'
                                    }`}
                            >
                                {category}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ProjectCard
                                    title={project.title}
                                    category={project.category}
                                    imageSrc={project.imageSrc}
                                    client={project.client}
                                    description={project.description}
                                />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* No Results Message */}
                    {filteredProjects.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <p className="text-2xl text-neutral-400 font-semibold">
                                Žiadne projekty v tejto kategórii
                            </p>
                        </motion.div>
                    )}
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
                            Chcete byť súčasťou
                            <br />
                            nášho portfólia?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Kontaktujte nás a spoločne vytvoríme projekt, na ktorý budete hrdí.
                        </p>
                        <a href="/kontakt">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-gradient-to-r from-amber-gold to-blaze-orange text-white font-bold text-lg px-12 py-4 shadow-2xl hover:shadow-amber-gold/50 transition-all"
                            >
                                Začnime spoluprácu
                            </motion.button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
