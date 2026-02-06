import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home, Download } from 'lucide-react';
import { getCategoryBySlug } from '../data/shopData';
import { ProductCard } from '../components/shop/ProductCard';

export const CategoryPage: React.FC = () => {
    const { category } = useParams<{ category: string }>();
    const categoryData = category ? getCategoryBySlug(category) : undefined;

    // Redirect to shop if category not found
    if (!categoryData) {
        return <Navigate to="/obchod" replace />;
    }

    const Icon = categoryData.icon;
    const isPromoCategory = categoryData.slug === 'reklamne-predmety';

    return (
        <div className="bg-white">
            {/* Breadcrumb */}
            <div className="bg-neutral-50 border-b border-neutral-200">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Link to="/" className="hover:text-azure-blue transition-colors flex items-center gap-1">
                            <Home size={16} />
                            <span>Domov</span>
                        </Link>
                        <ChevronRight size={16} />
                        <Link to="/obchod" className="hover:text-azure-blue transition-colors">
                            Obchod
                        </Link>
                        <ChevronRight size={16} />
                        <span className="text-neutral-900 font-semibold">{categoryData.title}</span>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className={`absolute inset-0 bg-gradient-to-br ${categoryData.gradient} animate-pulse`} />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-white/20"
                    >
                        <Icon size={20} className="text-white" />
                        <span className="text-white font-semibold">KATEGÓRIA</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl tracking-tighter mb-6 text-white"
                    >
                        {categoryData.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium"
                    >
                        {categoryData.description}
                    </motion.p>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-12"
                    >
                        <h2 className="font-black text-4xl tracking-tight mb-4">
                            Naše Produkty
                        </h2>
                        <p className="text-neutral-600 text-lg">
                            Preskúmajte našu ponuku a kontaktujte nás pre cenovú ponuku
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categoryData.products.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                name={product.name}
                                description={product.description}
                                price={product.price}
                                imageSrc={product.image}
                                delay={index * 0.1}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* PDF Catalogs Section - Only for Promotional Items */}
            {isPromoCategory && (
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-12"
                        >
                            <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                                PDF Katalógy
                            </h2>
                            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                                Stiahnite si naše kompletné katalógy reklamných predmetov
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {[
                                { name: 'Písacie Potreby', pages: '24 strán', size: '2.5 MB' },
                                { name: 'Textil a Oblečenie', pages: '32 strán', size: '3.8 MB' },
                                { name: 'Technológie', pages: '18 strán', size: '2.1 MB' },
                            ].map((catalog, index) => (
                                <motion.div
                                    key={catalog.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-neutral-50 border-2 border-neutral-200 hover:border-neutral-900 p-8 transition-all group"
                                >
                                    <div className="mb-6">
                                        <div className={`w-16 h-16 bg-gradient-to-br ${categoryData.gradient} flex items-center justify-center mb-4`}>
                                            <Download size={32} className="text-white" />
                                        </div>
                                        <h3 className="font-black text-2xl tracking-tight mb-2 group-hover:text-azure-blue transition-colors">
                                            {catalog.name}
                                        </h3>
                                        <div className="flex gap-4 text-sm text-neutral-600">
                                            <span>{catalog.pages}</span>
                                            <span>•</span>
                                            <span>{catalog.size}</span>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-gradient-to-r from-azure-blue to-blue-violet text-white font-bold py-3 px-6 flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                                    >
                                        <Download size={18} />
                                        <span>Stiahnuť PDF</span>
                                    </motion.button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-24 bg-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">
                            Nenašli ste, čo hľadáte?
                        </h2>
                        <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
                            Kontaktujte nás a my vám pripravíme riešenie presne na mieru
                        </p>
                        <Link to="/kontakt">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-gradient-to-r from-neon-pink to-blaze-orange text-white font-bold py-4 px-12 text-lg hover:shadow-2xl transition-shadow"
                            >
                                Kontaktujte nás
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
