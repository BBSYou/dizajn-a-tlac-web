import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    PaintBucket,
    Repeat,
    Droplets,
    Shirt,
    Sparkles,
    Palette,
} from 'lucide-react';

export const SietotlacPage: React.FC = () => {
    const features = [
        {
            icon: Droplets,
            title: 'Vysoká odolnosť',
            description: 'Farba sa vpíja priamo do vlákien alebo vytvára silnú vrstvu, ktorá vydrží časté pranie.',
        },
        {
            icon: Repeat,
            title: 'Výhodné pre série',
            description: 'Pri väčších objemoch (nad 20-50 ks) je sieťotlač cenovo bezkonkurenčná.',
        },
        {
            icon: Sparkles,
            title: 'Špeciálne efekty',
            description: 'Možnosť tlače zlatou, striebornou, reflexnou, 3D (puff) alebo krakelovacou farbou.',
        },
        {
            icon: Palette,
            title: 'Pantone farby',
            description: 'Presné miešanie odtieňov podľa vášho dizajn manuálu (Pantone Matching System).',
        },
        {
            icon: Shirt,
            title: 'Rôzne materiály',
            description: 'Tlač na bavlnu, polyester, nylon, papier, plast, drevo aj kov.',
        },
    ];

    const pricingTiers = [
        {
            name: 'Tričká (50 ks)',
            price: 'od 5€',
            features: [
                'Vrátane trička Basic',
                'Jednofarebná potlač',
                'Príprava sít v cene',
                'Balenie po 10 ks',
                'Ideálne pre eventy',
            ],
            highlight: true,
        },
        {
            name: 'Mikiny (20 ks)',
            price: 'od 15€',
            features: [
                'Kvalitná mikina 280g',
                'Potlač na chrbát/hrud',
                'Dlhá životnosť potlače',
                'Možný mix veľkostí',
            ],
        },
        {
            name: 'Tašky (100 ks)',
            price: 'od 1.50€',
            features: [
                'Bavlnená nákupná taška',
                'Eko propagácia',
                'Veľká plocha potlače',
                'Rýchla výroba',
                'Množstevná zľava',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Príprava šablóny',
            description: 'Pre každú farbu vyrobíme samostatné sito (šablónu) osvitom fotocitlivej vrstvy.',
        },
        {
            number: '02',
            title: 'Miešanie farieb',
            description: 'Ručne namiešame presné odtiene farieb podľa vašich požiadaviek.',
        },
        {
            number: '03',
            title: 'Tlač a fixácia',
            description: 'Farbu pretlačíme cez sito na textil a následne tepelne zafixujeme v tuneli.',
        },
    ];

    return (
        <div className="bg-white">
            <ServiceHero
                title="Sieťotlač"
                subtitle="TECHNOLÓGIE"
                description="Tradičná a najtrvácnejšia metóda potlače textilu a reklamných predmetov pre väčšie série."
                gradientFrom="from-blue-600"
                gradientTo="to-cyan-600"
                icon={PaintBucket}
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
                            Cenník sieťotlače
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Cena výrazne klesá s rastúcim počtom kusov
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Pre presnú kalkuláciu nás kontaktujte. Cenu ovplyvňuje počet kusov a počet farieb v motíve."
                    />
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
                            Použitie sieťotlače
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { title: 'Firemné oblečenie', desc: 'Tričká, polokošele, montérky s logom.' },
                            { title: 'Merch pre kapely', desc: 'Kvalitná potlač, ktorá sa neoperie.' },
                            { title: 'Tašky a batohy', desc: 'Bavlnené a netkané tašky na konferencie.' },
                            { title: 'Dáždniky', desc: 'Potlač na nepremokavé materiály.' },
                            { title: 'Papierové tašky', desc: 'Luxusné tašky s potlačou.' },
                            { title: 'Textilné etikety', desc: 'Potlač priamo na textil (necktagy).' },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100"
                            >
                                <PaintBucket size={24} className="text-cyan-600 mb-4" />
                                <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-neutral-500">{item.desc}</p>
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
                            Plánujete väčšiu objednávku?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Pri sieťotlači platí: čím viac kusov, tým nižšia cena za kus.
                        </p>
                        <a href="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12">
                                Vyžiadať kalkuláciu
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
