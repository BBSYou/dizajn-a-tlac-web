import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Camera, Eye, Zap, Image, Award, Sparkles } from 'lucide-react';

export const FotografiaPage: React.FC = () => {
    const features = [
        { icon: Camera, title: 'Štúdiová fotografia', description: 'Profesionálne osvetlené produktové fotky na bielom alebo farebnom pozadí.' },
        { icon: Eye, title: 'Lifestyle zábery', description: 'Produkty v prirodzenom prostredí pre autentický vizuál.' },
        { icon: Image, title: 'Retuš fotografií', description: 'Profesionálna úprava farieb, kontrastu a odstránenie nežiaducich detailov.' },
        { icon: Zap, title: 'Rýchle dodanie', description: 'Základná úprava do 24 hodín, kompletná retuš do 3 dní.' },
        { icon: Award, title: 'Vysoké rozlíšenie', description: 'Fotografie vo vysokom rozlíšení vhodné pre tlač a web.' },
        { icon: Sparkles, title: 'E-shop ready', description: 'Fotografie pripravené priamo na použitie v e-shope.' },
    ];

    const pricingTiers = [
        { name: 'Základný balík', price: '150€', features: ['10 produktových fotografií', 'Štúdiové osvetlenie', 'Základná retuš', 'Web rozlíšenie', 'Dodanie do 3 dní'] },
        { name: 'E-shop balík', price: '350€', features: ['30 produktových fotografií', 'Rôzne uhly pohľadu', 'Profesionálna retuš', 'Print + web rozlíšenie', 'Dodanie do 5 dní'], highlight: true },
        { name: 'Prémiový balík', price: '600€', features: ['50 produktových fotografií', 'Lifestyle + štúdiové', 'Pokročilá retuš', 'Všetky formáty', 'Dodanie do 7 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Konzultácia', description: 'Dohodneme štýl, pozadie a účel fotografií (e-shop, katalóg...).' },
        { number: '02', title: 'Fotenie', description: 'Nafotíme produkty v profesionálnom štúdiu alebo na mieste.' },
        { number: '03', title: 'Retuš a dodanie', description: 'Up ravíme fotografie a dodáme v požadovaných formátoch.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Produktová fotografia" subtitle="DIZAJN" description="Profesionálne fotografie, ktoré zvýšia predaj vašich produktov" gradientFrom="from-neon-pink" gradientTo="to-pink-600" icon={Camera} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Investícia, ktorá sa vráti v predajoch</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Fotenie na mieste od 200€ + doprava. Pre katalógy a veľké série vyžiadajte individuálnu ponuku." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Portfólio fotografií</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800', 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Pripravení na fotenie?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte profesionálne fotografie pre váš e-shop</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
