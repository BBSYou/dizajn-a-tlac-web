import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Palette, FileText, Image, Zap, Award, CheckCircle2 } from 'lucide-react';

export const GrafickyDizajnPage: React.FC = () => {
    const features = [
        { icon: FileText, title: 'Letáky a brožúry', description: 'Profesionálne tlačoviny, ktoré zaujmú a presvedčia.' },
        { icon: Image, title: 'Social media grafika', description: 'Jednotný vizuál pre všetky vaše sociálne siete.' },
        { icon: Palette, title: 'Billboardy a plagáty', description: 'Veľkoformátové návrhy s maximálnym vizuálnym dopadom.' },
        { icon: Zap, title: 'Rýchle dodanie', description: 'Väčšinu grafických prác dodáme do 2-3 dní.' },
        { icon: Award, title: 'Print-ready súbory', description: 'Pripravené podklady priamo pre tlačiareň.' },
        { icon: CheckCircle2, title: 'Neobmedzené revízie', description: 'Opravy robíme, kým nie ste spokojní.' },
    ];

    const pricingTiers = [
        { name: 'Leták A5', price: '50€', features: ['Jednostranný/obojstranný', 'Vlastný dizajn', '2 kolá revízií', 'Print-ready PDF', 'Dodanie do 3 dní'] },
        { name: 'Brožúra 8 strán', price: '200€', features: ['Formát A4/A5', 'Profesionálny layout', '3 kolá revízií', 'Print-ready PDF', 'Dodanie do 5 dní'], highlight: true },
        { name: 'Social media (10 ks)', price: '150€', features: ['10 grafík na mieru', 'FB, IG formáty', 'Jednotný štýl', 'Editable zdrojové súbory', 'Dodanie do 5 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Briefing', description: 'Zistíme účel, cieľovú skupinu a požadovaný štýl.' },
        { number: '02', title: 'Návrh', description: 'Vytvoríme prvý návrh podľa vašich požiadaviek.' },
        { number: '03', title: 'Finalizácia', description: 'Po schválení dodáme print-ready súbory.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Grafický dizajn" subtitle="DIZAJN" description="Marketingové materiály, ktoré zaujmú a presvedčia vašich zákazníkov" gradientFrom="from-neon-pink" gradientTo="to-pink-600" icon={Palette} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Transparentné ceny grafických prác</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Plagát od 80€. Katalóg od 400€. Pre väčšie projekty vyžiadajte individuálnu ponuku." />
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 max-w-4xl mx-auto">
                        <h3 className="font-black text-3xl tracking-tight mb-8 text-center">Ďalšie služby</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[{ name: 'Plagát A3', price: '80€' }, { name: 'Katalóg (20 strán)', price: '400€' }, { name: 'Prezentácia (10 slidov)', price: '200€' }, { name: 'Infografika', price: '100€' }].map((item, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center justify-between p-4 bg-neutral-50 border-2 border-neutral-100">
                                    <span className="font-bold">{item.name}</span>
                                    <span className="text-xl font-black text-neon-pink">{item.price}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Ukážky prác</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800', 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800', 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800', 'https://images.unsplash.com/photo-1611332244357-e94bb6d8f59e?w=800', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-[3/4]">
                                <img src={img} alt={`Design ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Potrebujete grafický dizajn?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Nezáväzná ponuka do 24 hodín</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
