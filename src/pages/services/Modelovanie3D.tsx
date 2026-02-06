import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Box, Palette, Zap, Award, Eye, Package } from 'lucide-react';

export const Modelovanie3DPage: React.FC = () => {
    const features = [
        { icon: Eye, title: 'Fotorealistické rendery', description: 'Vysoko detailné 3D vizualizácie nerozoznateľné od fotografie.' },
        { icon: Package, title: 'Produktová vizualizácia', description: 'Ukážte produkt pred výrobou - perfektné pre e-shopy a katalógy.' },
        { icon: Palette, title: 'Packaging dizajn', description: '3D náhľady obalov - vidíte výsledok ešte pred tlačou.' },
        { icon: Zap, title: 'Rýchle úpravy', description: 'Zmeny farebnosti, materiálov alebo kompozície behom pár hodín.' },
        { icon: Award, title: 'Animácie', description: '360° rotácie alebo krátke reklamné videá vášho produktu.' },
        { icon: Palette, title: 'Komerčné použitie', description: 'Plné práva na použitie vo vašich marketingových materiáloch.' },
    ];

    const pricingTiers = [
        { name: 'Jednoduchý produkt', price: '150€', features: ['Jednoduchý tvar', '1 materiál', '3 rendery (rôzne uhly)', '2 kolá revízií', 'Dodanie do 5 dní'] },
        { name: 'Komplexný produkt', price: '300€', features: ['Zložitejší model', 'Viac materiálov', '5 renderov', '3 kolá revízií', 'Dodanie do 7 dní'], highlight: true },
        { name: 'Arch. render', price: 'od 500€', features: ['Interiér/exteriér', 'Realistické osvetlenie', 'Kompletná scéna', 'Neobmedzené revízie', 'Podľa dohody'] },
    ];

    const processSteps = [
        { number: '01', title: 'Briefing', description: 'Pošlite nám nákresy, fotky reference alebo existujúci produkt.' },
        { number: '02', title: 'Modelovanie', description: 'Vytvoríme 3D model a pošleme na schválenie.' },
        { number: '03', title: 'Finálne rendery', description: 'Po schválení vytvoríme finálne fotorealistické vizualizácie.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="3D Modelovanie" subtitle="DIZAJN" description="Fotorealistické 3D vizualizácie produktov, obalov a architektonických priestorov" gradientFrom="from-neon-pink" gradientTo="to-pink-600" icon={Box} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Transparentné ceny 3D vizualizácií</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Animácie od 500€. Pre veľké projekty vyžiadajte individuálnu ponuku." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady 3D modelov</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', 'https://images.unsplash.com/photo-1618547133-6a9be3f6ae4f?w=800', 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800', 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`3D ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Potrebujete 3D vizualizáciu?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte cenovú ponuku do 24 hodín</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
