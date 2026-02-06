import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Globe, Zap, Smartphone, Award, TrendingUp, Shield } from 'lucide-react';

export const WebstrankyPage: React.FC = () => {
    const features = [
        { icon: Smartphone, title: 'Responzívny dizajn', description: 'Perfektný vzhľad na mobile, tablete i počítači.' },
        { icon: Zap, title: 'Rýchle načítanie', description: 'Optimalizované pre rýchlosť a SEO.' },
        { icon: TrendingUp, title: 'SEO ready', description: 'Technicky pripravené pre vysoké pozície vo vyhľadávaní.' },
        { icon: Shield, title: 'Bezpečnosť', description: 'SSL certifikát a pravidelné aktualizácie.' },
        { icon: Award, title: 'Moderný dizajn', description: 'Trendy dizajn, ktorý zaujme návštevníkov.' },
        { icon: Globe, title: 'Hosting a doména', description: 'Pomôžeme s výberom hostingu a registráciou domény.' },
    ];

    const pricingTiers = [
        { name: 'Landing page', price: '400€', features: ['1 stránka', 'Responzívny dizajn', 'Kontaktný formulár', 'SEO základy', 'Dodanie do 7 dní'] },
        { name: 'Prezentačný web', price: '800€', features: ['Do 5 podstránok', 'Vlastný dizajn', 'Blog/aktuality', 'SEO optimalizácia', 'Dodanie do 14 dní'], highlight: true },
        { name: 'E-commerce', price: 'od 2,500€', features: ['Online obchod', 'Platobná brána', 'Admin systém', 'Produkty neobmedzene', 'Podľa dohody'] },
    ];

    const processSteps = [
        { number: '01', title: 'Analýza', description: 'Zistíme účel webu, cieľovú skupinu a funkcionality.' },
        { number: '02', title: 'Dizajn a vývoj', description: 'Vytvoríme dizajn a naprogramujeme web.' },
        { number: '03', title: 'Spustenie', description: 'Nasadíme na server a zaškolíme na správu obsahu.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Tvorba webstránok" subtitle="MARKETING" description="Moderné, responzívne webstránky, ktoré konvertujú návštevníkov na zákazníkov" gradientFrom="from-azure-blue" gradientTo="to-blue-600" icon={Globe} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Investícia do online prítomnosti</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Firemný web (10+ strán) od 1 500€. Mesačná údržba od 50€/mes." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Naše webové projekty</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800', 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800', 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-video">
                                <img src={img} alt={`Website ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Potrebujete webstránku?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte cenovú ponuku do 24 hodín</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
