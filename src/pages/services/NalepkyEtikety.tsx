import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Sticker, Zap, Palette, Package, Shield, Sparkles } from 'lucide-react';

export const NalepkyEtiketyPage: React.FC = () => {
    const features = [
        { icon: Sparkles, title: 'Vlastné tvary', description: 'Kruhové, štvorcové, alebo úplne vlastný tvar podľa vašich predstáv.' },
        { icon: Palette, title: 'Dizajn zdarma', description: 'Navrhneme vám grafiku nálepiek úplne zdarma v rámci objednávky.' },
        { icon: Shield, title: 'Rôzne materiály', description: 'Papier, vinyl, priehľadné, holografické - materiál pre každý účel.' },
        { icon: Zap, title: 'Rýchla výroba', description: 'Väčšinu nálepiek vyrobíme do 2-3 pracovných dní.' },
        { icon: Package, title: 'Veľké i malé série', description: 'Od 10 kusov až po tisíce. Cena klesá s množstvom.' },
        { icon: Sparkles, title: 'Rôzne povrchy', description: 'Matné, lesklé, alebo laminované pre vyššiu odolnosť.' },
    ];

    const pricingTiers = [
        { name: '100 nálepok', price: '30€', features: ['Papierové nálepky', 'Jeden vlastný tvar', 'Farebná tlač', 'Dizajn zdarma', 'Dodanie do 3 dní'] },
        { name: '500 nálepok', price: '100€', features: ['Papierové nálepky', 'Jeden vlastný tvar', 'Farebná tlač', 'Dizajn zdarma', 'Dodanie do 3 dní'], highlight: true },
        { name: '1000 nálepok', price: '180€', features: ['Papierové nálepky', 'Jeden vlastný tvar', 'Farebná tlač', 'Dizajn zdarma', 'Dodanie do 3 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Špecifikácia', description: 'Dohodneme tvar, materiál, veľkosť a počet nálepiek.' },
        { number: '02', title: 'Návrh', description: 'Vytvoríme dizajn alebo spracujeme váš podklad.' },
        { number: '03', title: 'Výroba', description: 'Vytlačíme, vystrihneme a dodáme kuriérom.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Nálepky & Etikety" subtitle="TLAČ" description="Vlastné nálepky a etikety pre produkty, propagáciu alebo dekoráciu" gradientFrom="from-blaze-orange" gradientTo="to-orange-600" icon={Sticker} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník nálepiek</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Transparentné ceny pre papierové nálepky</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Vinylové nálepky: 100ks/50€, 500ks/180€. Pre holografické a špeciálne materiály vyžiadajte ponuku." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady nálepiek</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=800', 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800', 'https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?w=800', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800', 'https://images.unsplash.com/photo-1572635148050-7a8a1a3b6f3a?w=800', 'https://images.unsplash.com/photo-1548094878-84ced0f6896d?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`Sticker ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Objednajte vlastné nálepky</h2>
                        <p className="text-xl text-neutral-300 mb-10">Nezáväzná cenová ponuka do 24 hodín</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
