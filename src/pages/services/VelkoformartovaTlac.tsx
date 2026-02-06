import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    Printer,
    Zap,
    Ruler,
    Shield,
    Truck,
    Settings,
} from 'lucide-react';

export const VelkoformatovaTlacPage: React.FC = () => {
    const features = [
        {
            icon: Ruler,
            title: 'Veľké formáty',
            description: 'Tlačíme až do formátu 3x6 metrov. Billboard, banner, roll-up - čokoľvek potrebujete.',
        },
        {
            icon: Shield,
            title: 'Odolné materiály',
            description: 'Vonkajšia i vnútorná reklama. PVC banner, textília, vinyl, mesh - materiály pre každý účel.',
        },
        {
            icon: Zap,
            title: 'Rýchla výroba',
            description: 'Väčšinu veľkoformátových tlačí dokážeme vyrobiť do 2-3 pracovných dní.',
        },
        {
            icon: Settings,
            title: 'Montáž a inštalácia',
            description: 'Zabezpečíme montáž a inštaláciu vrátane konštrukcií a rámov.',
        },
        {
            icon: Truck,
            title: 'Doprava',
            description: 'Dovezieme kamkoľvek na Slovensku. Pre nákladnejšie konštrukcie vlastnou dopravou.',
        },
        {
            icon: Printer,
            title: 'Špičková kvalita',
            description: 'Moderná UV tlač s ostrými farbami a vysokým rozlíšením.',
        },
    ];

    const pricingTiers = [
        {
            name: 'Roll-up banner',
            price: '75€',
            features: [
                '85 x 200 cm',
                'Vrátane konštrukcie',
                'Tlač na prémiový materiál',
                'Prepravný obal zdarma',
                'Dodanie do 3 dní',
            ],
        },
        {
            name: 'PVC Banner',
            price: '15€/m²',
            features: [
                'Rôzne rozmery na mieru',
                'Odolný PVC materiál 510g',
                'S kovami a očkami',
                'Vhodný do exteriéru',
                'Dodanie do 2-3 dní',
            ],
            highlight: true,
        },
        {
            name: 'Billboard 3x6m',
            price: '200€',
            features: [
                '3 x 6 metrov',
                'Premium PVC mesh',
                'S očkami po obvode',
                'Certifikovaný materiál',
                'Dodanie do 5 dní',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Konzultácia',
            description: 'Dohodneme si rozmery, materiál a spôsob použitia (interiér/exteriér).',
        },
        {
            number: '02',
            title: 'Návrh a tlač',
            description: 'Pripravíme podklady a vytlačíme na špičkovej UV tlačiarni.',
        },
        {
            number: '03',
            title: 'Montáž',
            description: 'Na požiadavku zabezpečíme aj montáž a inštaláciu priamo u vás.',
        },
    ];

    return (
        <div className="bg-white">
            <ServiceHero
                title="Veľkoformátová tlač"
                subtitle="TLAČ"
                description="Bannery, roll-upy, billboardy a polepy vozidiel vo veľkom formáte a v prémiovej kvalite"
                gradientFrom="from-blaze-orange"
                gradientTo="to-orange-600"
                icon={Printer}
            />

            <ServiceFeatures features={features} />

            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Cenník
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Orientačné ceny veľkoformátovej tlače
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Ceny sú uvedené s DPH. Pre polepy vozidiel a nestandardné rozmery vyžiadajte individuálnu ponuku."
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 max-w-4xl mx-auto"
                    >
                        <h3 className="font-black text-3xl tracking-tight mb-8 text-center">
                            Ďalšie služby
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { name: 'Fotoobraz na canvas', price: 'od 30€/m²' },
                                { name: 'Samolepky na okná', price: 'od 20€/m²' },
                                { name: 'Polep vozidla (čiastočný)', price: 'od 300€' },
                                { name: 'Polep vozidla (celý)', price: 'od 800€' },
                                { name: 'Výstavný stánok', price: 'cenová ponuka' },
                                { name: 'Montáž a inštalácia', price: 'od 100€' },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="flex items-center justify-between p-4 bg-neutral-50 border-2 border-neutral-100"
                                >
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
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Príklady realizácií
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
                            'https://images.unsplash.com/photo-1624378439575-e3c281c52c51?w=800',
                            'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800',
                            'https://images.unsplash.com/photo-1573496799515-eebbb63814f2?w=800',
                            'https://images.unsplash.com/photo-1534312527009-56c7016453e6?w=800',
                            'https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?w=800',
                        ].map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden aspect-[3/2]"
                            >
                                <img
                                    src={image}
                                    alt={`Example ${index + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">
                            Pripravení začať?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Kontaktujte nás pre nezáväznú cenovú ponuku
                        </p>
                        <a href="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12">
                                Nezáväzná ponuka
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
