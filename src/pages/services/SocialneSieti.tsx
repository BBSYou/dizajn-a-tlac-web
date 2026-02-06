import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Share2, Calendar, TrendingUp, Users, Award, BarChart3 } from 'lucide-react';

export const SocialneSietiPage: React.FC = () => {
    const features = [
        { icon: Calendar, title: 'Pravidelný obsah', description: 'Tvorba a publikovanie postov podľa dohodnutého plánu.' },
        { icon: Users, title: 'Community management', description: 'Odpovedanie na správy a komentáre - komunikácia s komunitou.' },
        { icon: TrendingUp, title: 'Rast sledovateľov', description: 'Organické stratégie pre zvýšenie počtu fanúšikov.' },
        { icon: Award, title: 'Profesionálne grafiky', description: 'Každý post s vlastnou grafikou v jednotnom štýle.' },
        { icon: BarChart3, title: 'Mesačné reporty', description: 'Pravidelné reporty s analytickými údajmi a výsledkami.' },
        { icon: Share2, title: 'Multi-platform', description: 'Správa Facebook, Instagram, LinkedIn a ďalších platforiem.' },
    ];

    const pricingTiers = [
        { name: 'Základný', price: '250€/mes', features: ['10 postov mesačne', 'Tvorba grafík', 'Community management', 'Mesačný report', 'FB + IG'] },
        { name: 'Štandardný', price: '450€/mes', features: ['20 postov + stories', 'Profesionálne grafiky', 'Aktívny community management', 'Detailné reporty', 'FB + IG + LinkedIn'], highlight: true },
        { name: 'Prémiový', price: '800€/mes', features: ['Daily content', 'Stories a reels', 'Platené kampane', 'Kompletný marketing', 'Všetky platformy'] },
    ];

    const processSteps = [
        { number: '01', title: 'Stratégia', description: 'Vytvoríme content plán a dohodneme štýl komunikácie.' },
        { number: '02', title: 'Tvorba obsahu', description: 'Píšeme texty, vytvárame grafiky a plánujeme publikovanie.' },
        { number: '03', title: 'Správa a reporting', description: 'Publikujeme, odpovedáme na komentáre a analyzujeme výsledky.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Správa sociálnych sietí" subtitle="MARKETING" description="Budujeme vašu online prítomnosť a komunikujeme s vašimi zákazníkmi" gradientFrom="from-azure-blue" gradientTo="to-blue-600" icon={Share2} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Mesačné balíky správy sociálnych sietí</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Minimálna doba spolupráce 3 mesiace. Možnosť doplnenia platenými reklamami." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady social obsahu</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600', 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600', 'https://images.unsplash.com/photo-1611926653670-a559f7d2d9c5?w=600', 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600', 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600', 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600', 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600', 'https://images.unsplash.com/photo-1611162618479-ee3d24aaef0b?w=600'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`Social ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Zveríme nám sociálne siete?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte profesionálnu správu vašej online prítomnosti</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
