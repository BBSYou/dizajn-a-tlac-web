import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Target, TrendingUp, BarChart3, Zap, Award, DollarSign } from 'lucide-react';

export const OnlineKampanePage: React.FC = () => {
    const features = [
        { icon: Target, title: 'Presné cielenie', description: 'Oslovíme presne tých zákazníkov, ktorí majú záujem o vaše produkty.' },
        { icon: TrendingUp, title: 'Merateľné výsledky', description: 'Sledujeme každý klik, konverziu a ROI kampane.' },
        { icon: BarChart3, title: 'A/B testovanie', description: 'Testujeme rôzne varianty a optimalizujeme výkon.' },
        { icon: Zap, title: 'Rýchle výsledky', description: 'Prvé výsledky uvidíte už za pár dní od spustenia.' },
        { icon: Award, title: 'Certifikovaní špecialisti', description: 'Google Ads a Meta certifikácie garantujú profesionalitu.' },
        { icon: DollarSign, title: 'ROI focus', description: 'Zameriavame sa na maximalizáciu návratnosti investície.' },
    ];

    const pricingTiers = [
        { name: 'Nastavenie', price: '300€', features: ['Jednorazový poplatok', 'Nastavenie kampaní', 'Výber kľúčových slov', 'Vytvorenie reklám', 'Landing page audit'] },
        { name: 'Google Ads správa', price: '15% z budgetu', period: '/mes (min. 200€)', features: ['Mesačná optimalizácia', 'A/B testing', 'Detailné reporty', 'Keyword research', 'Min. budget 1000€/mes'], highlight: true },
        { name: 'Komplexná správa', price: 'od 500€', period: '/mes', features: ['Google + Facebook/IG', 'Retargeting kampane', 'Grafika + copywriting', 'Pokročilé reporting', 'Strategické konzultácie'] },
    ];

    const processSteps = [
        { number: '01', title: 'Audit a stratégia', description: 'Analyzujeme trh, konkurenciu a vytvoríme kampaňovú stratégiu.' },
        { number: '02', title: 'Nastavenie a spustenie', description: 'Nastavíme kampane, vytvoríme reklamy a spustíme.' },
        { number: '03', title: 'Optimalizácia', description: 'Pravidelne testujeme a optimalizujeme pre lepšie výsledky.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Online kampane" subtitle="MARKETING" description="Cielené reklamné kampane na Google a sociálnych sieťach, ktoré prinášajú merateľné výsledky" gradientFrom="from-azure-blue" gradientTo="to-blue-600" icon={Target} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Transparentné ceny správy kampaní</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Facebook/Instagram Ads: 15% z budgetu (min. 200€/mes). Odporúčaný mesačný budget min. 1000€." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Výsledky našich kampaní</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {[{ metric: '380%', label: 'Priemerný ROI' }, { metric: '2.8%', label: 'Konverzný pomer' }, { metric: '45%', label: 'Pokles CPC' }].map((stat, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-8 bg-white border-2 border-neutral-100">
                                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-azure-blue to-blue-600 mb-2">{stat.metric}</div>
                                <div className="text-neutral-600 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Pripravení na online kampane?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte audit a stratégiu zdarma</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
