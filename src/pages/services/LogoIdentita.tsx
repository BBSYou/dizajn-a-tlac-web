import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Layers, Palette, Award, FileText, Zap, CheckCircle2 } from 'lucide-react';

export const LogoIdentitaPage: React.FC = () => {
    const features = [
        { icon: Palette, title: 'Originálny dizajn', description: 'Vytvoríme jedinečné logo presne podľa vašej brand identity.' },
        { icon: FileText, title: 'Brand manual', description: 'Kompletný návod na používanie loga, farieb a typografie.' },
        { icon: Award, title: 'Vektorový súbor', description: 'Logo vo vektorovom formáte - škálovateľné bez straty kvality.' },
        { icon: Zap, title: 'Rýchle revízie', description: 'Neobmedzené úpravy dokým nie ste 100% spokojní.' },
        { icon: CheckCircle2, title: 'Všetky formáty', description: 'PNG, JPG, SVG, AI, EPS - všetko čo potrebujete.' },
        { icon: Palette, title: 'Farebné varianty', description: 'Farebná, čiernobiela a inverzná verzia loga.' },
    ];

    const pricingTiers = [
        { name: 'Základné logo', price: '250€', features: ['Originálny dizajn loga', '3 návrhy na výber', '3 kolá revízií', 'Všetky formáty súborov', 'Dodanie do 7 dní'] },
        { name: 'Logo + vizitky', price: '400€', features: ['Originálny dizajn loga', '3 návrhy na výber', 'Dizajn vizitiek', 'Neobmedzené revízie', 'Dodanie do 10 dní'], highlight: true },
        { name: 'Brand manual', price: '1,200€', features: ['Kompletná vizuálna identita', 'Logo + všetky aplikácie', 'Brand manual (20+ strán)', 'Firemné tlačoviny', 'Dodanie do 21 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Briefing', description: 'Zistíme vaše hodnoty, cieľovú skupinu a preferencie.' },
        { number: '02', title: 'Návrhy', description: 'Vytvoríme 3 rôzne koncepty loga na výber.' },
        { number: '03', title: 'Finalizácia', description: 'Vyladíme zvolený návrh a dodáme všetky formáty.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Logo & Firemná identita" subtitle="DIZAJN" description="Jedinečná vizuálna identita, ktorá vás odlíši od konkurencie" gradientFrom="from-neon-pink" gradientTo="to-pink-600" icon={Layers} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Investícia do profesionálnej identity</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Redizajn existujúceho loga od 200€. Kompletný rebranding od 2 000€." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Portfólio lôg</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800', 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800', 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800', 'https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=800', 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800', 'https://images.unsplash.com/photo-1598520106830-8c45c2035460?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square bg-white p-8 border-2 border-neutral-100">
                                <img src={img} alt={`Logo ${i + 1}`} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Pripravení na nové logo?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte profesionálnu identitu pre váš biznis</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
