import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { SignpostBig, Lightbulb, Wrench, Shield, Zap, Award } from 'lucide-react';

export const ReklamneTabulePage: React.FC = () => {
    const features = [
        { icon: Lightbulb, title: 'Svetelné reklamy', description: 'LED podsvietené reklamy pre maximálnu viditeľnosť aj v noci.' },
        { icon: Shield, title: 'Odolné materiály', description: 'Materiály odolné voči poveternostným vplyvom - ideálne do exteriéru.' },
        { icon: Wrench, title: 'Montáž a inštalácia', description: 'Kompletné riešenie vrátane montáže a zapojenia elektriky.' },
        { icon: Zap, title: 'Vlastný dizajn', description: 'Vytvoríme dizajn presne podľa vašej brand identity.' },
        { icon: Award, title: 'Certifikáty', description: 'Všetky svetelné reklamy s potrebnými certifikátmi a revíziami.' },
        { icon: Shield, title: 'Záruka', description: '24 mesiacov záruka na LED osvetlenie a konštrukciu.' },
    ];

    const pricingTiers = [
        { name: 'Smerová tabuľa', price: 'od 150€', features: ['Do 1 m²', 'Tlač na dibond/PVC', 'Dizajn zdarma', 'Bez osvetlenia', 'Montáž možná'] },
        { name: 'Svetelná reklama', price: 'od 800€', features: ['Do 1 m²', 'LED podsvietenie', 'Profesionálny dizajn', 'Kompletná montáž', 'Certifikáty a revízia'], highlight: true },
        { name: 'Firemný štít', price: 'od 300€', features: ['Vyrezávané písmená', 'Rôzne materiály', 'Dizajn na mieru', 'Montáž na stenu/fasádu', '3D efekt'] },
    ];

    const processSteps = [
        { number: '01', title: 'Konzultácia', description: 'Zmeríame miesto, dohodneme dizajn, materiál a spôsob montáže.' },
        { number: '02', title: 'Výroba', description: 'Vyrobíme reklamnú tabuľu presne podľa špecifikácií.' },
        { number: '03', title: 'Montáž', description: 'Namontujeme a nainštalujeme vrátane elektrických prípojok.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Reklamné tabule" subtitle="TLAČ" description="Svetelné reklamy, firemné štíty a smerové tabule pre vašu firmu" gradientFrom="from-blaze-orange" gradientTo="to-orange-600" icon={SignpostBig} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Orientačné ceny reklamných tabulí</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Ceny závisia od veľkosti, materiálu a complexity montáže. Pre presnú cenovú ponuku nás kontaktujte." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Realizácie</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1566125882500-87e10f726cdc?w=800', 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=800', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-[4/3]">
                                <img src={img} alt={`Sign ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Chcete reklamnú tabuľu?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Vyžiadajte si nezáväznú cenovú ponuku</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
