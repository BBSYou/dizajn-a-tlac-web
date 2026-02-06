import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Shirt, Palette, Zap, Shield, Users, Award } from 'lucide-react';

export const PotlacTextiluPage: React.FC = () => {
    const features = [
        { icon: Palette, title: 'Rôzne techniky', description: 'Sieťotlač, DTG tlač, flex/flock - vyberieme najlepšiu techniku pre váš projekt.' },
        { icon: Shield, title: 'Kvalitný textil', description: 'Ponúkame značkové tričká (Fruit of the Loom, Gildan) alebo vlastný textil.' },
        { icon: Zap, title: 'Malé i veľké série', description: 'Od 5 kusov až po tisíce. Cena klesá s množstvom.' },
        { icon: Users, title: 'Pracovné odevy', description: 'Firemné odevy s logom, uniformy, pracovné bundy.' },
        { icon: Award, title: 'Odolná tlač', description: 'Tlač odolná voči praniu a UV žiareniu - vydrží roky.' },
        { icon: Palette, title: 'Dizajn zdarma', description: 'Pomôžeme s dizajnom loga alebo nápisu zadarmo.' },
    ];

    const pricingTiers = [
        { name: 'Tričko 5-10 ks', price: '12€/ks', features: ['Značkové tričko', '1 farba tlače', 'Dizajn zdarma', 'Odolná sieťotlač', 'Dodanie do 5 dní'] },
        { name: 'Tričko 50 ks', price: '8€/ks', features: ['Značkové tričko', '1 farba tlače', 'Dizajn zdarma', 'Odolná sieťotlač', 'Dodanie do 5 dní'], highlight: true },
        { name: 'Tričko 100+ ks', price: '6€/ks', features: ['Značkové tričko', '1 farba tlače', 'Dizajn zdarma', 'Odolná sieťotlač', 'Dodanie do 5 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Výber textilu', description: 'Vyberieme typ textilu, farbu a veľkosti podľa vašich požiadaviek.' },
        { number: '02', title: 'Návrh a schválenie', description: 'Pripravíme náhľad tlače a po schválení začneme výrobu.' },
        { number: '03', title: 'Tlač a dodanie', description: 'Vytlačíme kvalitnou sieťotlačou a dodáme kuriérom.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Potlač textilu" subtitle="TLAČ" description="Tričká, mikiny, pracovné odevy a tašky s vlastnou potlačou" gradientFrom="from-blaze-orange" gradientTo="to-orange-600" icon={Shirt} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník potlače</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Orientačné ceny pre potlač tričiek</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Mikiny od 18€/ks (5-10ks). Pracovné odevy - cenová ponuka. Tašky od 4€/ks (50ks)." />
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 max-w-4xl mx-auto">
                        <h3 className="font-black text-3xl tracking-tight mb-8 text-center">Ďalšie produkty</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[{ name: 'Mikina s kapucňou (5-10 ks)', price: '18€/ks' }, { name: 'Mikina s kapucňou (50+ ks)', price: '14€/ks' }, { name: 'Tašky bavlnené (50 ks)', price: '4€/ks' }, { name: 'Tašky bavlnené (100+ ks)', price: '3€/ks' }].map((item, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center justify-between p-4 bg-neutral-50 border-2 border-neutral-100">
                                    <span className="font-bold">{item.name}</span>
                                    <span className="text-xl font-black text-blaze-orange">{item.price}</span>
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
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady potlače</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800', 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`Textile ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Objednajte potlač textilu</h2>
                        <p className="text-xl text-neutral-300 mb-10">Kontaktujte nás pre nezáväznú ponuku</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
