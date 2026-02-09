import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    Cpu,
    Zap,
    Image,
    Layers,
    Clock,
    Palette,
} from 'lucide-react';

export const DigitalnaTlacPage: React.FC = () => {
    const features = [
        {
            icon: Palette,
            title: 'Plnofarebná tlač',
            description: 'Kvalitná digitálna tlač s jemnými prechodmi a detailami bez obmedzenia počtu farieb.',
        },
        {
            icon: Zap,
            title: 'Rýchlosť',
            description: 'Výroba bez nutnosti prípravy šablón. Ideálne pre expresné objednávky.',
        },
        {
            icon: Layers,
            title: 'Už od 1 kusu',
            description: 'Vďaka digitálnej technológii tlačíme efektívne aj kusové zákazky.',
        },
        {
            icon: Cpu,
            title: 'Moderné technológie',
            description: 'Využívame DTF, DTG, UV a Latex tlačiarne pre najlepší výsledok na každom materiáli.',
        },
        {
            icon: Clock,
            title: 'Flexibilita',
            description: 'Možnosť okamžitej korekcie a zmeny grafiky počas tlače.',
        },
        {
            icon: Image,
            title: 'Fotorealistická kvalita',
            description: 'Tlač fotografií a zložitých motívov v najvyššom rozlíšení.',
        },
    ];

    const pricingTiers = [
        {
            name: 'DTF Potlač (Tričko)',
            price: 'od 15€',
            features: [
                'Vrátane kvalitného trička',
                'Plnofarebná potlač',
                'Vysoká trvácnosť',
                'Už od 1 kusu',
                'Dodanie do 3 dní',
            ],
            highlight: true,
        },
        {
            name: 'UV Tlač (Predmety)',
            price: 'od 0.50€',
            features: [
                'Perá, zapaľovače, USB',
                'Odolná potlač',
                'Okamžité vytvrdnutie',
                'Cena závisí od počtu',
                'Možná personalizácia',
            ],
        },
        {
            name: 'Digitálna tlač (Papier)',
            price: 'od 0.30€',
            features: [
                'Letáky, vizitky, plagáty',
                'Okamžitá tlač',
                'Rôzne druhy papiera',
                'Obojstranná tlač',
                'Možnosť laminácie',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Príprava dát',
            description: 'Skontrolujeme vašu grafiku a pripravíme ju pre konkrétnu tlačovú technológiu.',
        },
        {
            number: '02',
            title: 'Samotná tlač',
            description: 'Realizujeme tlač na moderných strojoch s dôrazom na vernosť farieb.',
        },
        {
            number: '03',
            title: 'Dokončenie',
            description: 'Orezanie, fixácia alebo nanesenie na produkt a finálna kontrola kvality.',
        },
    ];

    return (
        <div className="bg-white">
            <ServiceHero
                title="Digitálna tlač"
                subtitle="TECHNOLÓGIE"
                description="Moderná a rýchla tlač priamo na textil, papier, baner či reklamné predmety bez nutnosti šablón."
                gradientFrom="from-violet-600"
                gradientTo="to-indigo-600"
                icon={Cpu}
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
                            Orientačné ceny digitálnej tlače
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Ceny sú uvedené s DPH. Pre veľké série a špecifické požiadavky vypracujeme individuálnu ponuku."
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
                            Typy digitálnej tlače
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {[
                            { title: 'DTF (Direct to Film)', desc: 'Revolučná metóda pre potlač textilu s vysokou odolnosťou.' },
                            { title: 'UV Tlač', desc: 'Priama potlač reklamných predmetov a doskových materiálov.' },
                            { title: 'DTG (Direct to Garment)', desc: 'Priama tlač do vlákien bavlny pre jemný dotyk.' },
                            { title: 'Latexová tlač', desc: 'Ekologická tlač pre interiérové tapety a exteriérové bannery.' },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-lg border border-neutral-100 hover:shadow-xl transition-all"
                            >
                                <h3 className="text-xl font-bold mb-3 text-violet-600">{item.title}</h3>
                                <p className="text-neutral-600">{item.desc}</p>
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
                            Potrebujete niečo vytlačiť?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Ozvite sa nám, poradíme vám najvhodnejšiu technológiu pre váš projekt.
                        </p>
                        <a href="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12">
                                Kontaktujte nás
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
