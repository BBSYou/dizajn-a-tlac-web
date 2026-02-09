import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    Zap,
    Target,
    Scan,
    Box,
    Glasses,
    PenTool,
} from 'lucide-react';

export const GravirovanieLaseromPage: React.FC = () => {
    const features = [
        {
            icon: Target,
            title: 'Extrémna presnosť',
            description: 'Laserový lúč dokáže vygravírovať aj tie najjemnejšie detaily a texty.',
        },
        {
            icon: Zap,
            title: 'Trvácnosť',
            description: 'Gravírovanie je nezmazateľné, odolné voči oteru, vode a chemikáliám.',
        },
        {
            icon: Scan,
            title: 'Bezkontaktná metóda',
            description: 'Materiál sa počas procesu nedotýka nástroja, čo zaručuje nepoškodenie povrchu.',
        },
        {
            icon: Box,
            title: 'Široká škála materiálov',
            description: 'Vhodné pre drevo, sklo, kožu, gumu, eloxovaný hliník, plasty a papier.',
        },
        {
            icon: Glasses,
            title: 'Estetický vzhľad',
            description: 'Výsledok pôsobí luxusne, elegantne a profesionálne.',
        },
        {
            icon: PenTool,
            title: 'Rezanie laserom',
            description: 'Okrem gravírovania dokážeme materiály ako drevo, papier či plexisklo aj vyrezávať.',
        },
    ];

    const pricingTiers = [
        {
            name: 'Pero s menom',
            price: 'od 1.50€',
            features: [
                'Vrátane kovového pera',
                'Nezmazateľný popis',
                'Široký výber farieb',
                'Už od 1 kusu',
                'Dodanie do 24 hodín',
            ],
            highlight: true,
        },
        {
            name: 'Drevený výrobok',
            price: 'od 5€',
            features: [
                'Gravírovanie do dosky',
                'Varešky, podložky',
                'Hlboký a kontrastný vpal',
                'Možnosť vyrezania tvaru',
                'Prírodný vzhľad',
            ],
        },
        {
            name: 'Termoska / Pohár',
            price: 'od 8€',
            features: [
                'Rotačné gravírovanie',
                'Po celom obvode',
                'Sklo alebo kov',
                'Odolné v umývačke',
                'Vlastný text/logo',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Výber predmetu',
            description: 'Donesiete si vlastný predmet alebo si vyberiete z našej ponuky reklamných predmetov.',
        },
        {
            number: '02',
            title: 'Nastavenie lasera',
            description: 'Na základe materiálu a grafiky presne nakalibrujeme výkon a rýchlosť lasera.',
        },
        {
            number: '03',
            title: 'Vypálenie',
            description: 'Laserový lúč odstráni vrchnú vrstvu materiálu a vytvorí trvalý a kontrastný nápis.',
        },
    ];

    return (
        <div className="bg-white">
            <ServiceHero
                title="Gravírovanie laserom"
                subtitle="TECHNOLÓGIE"
                description="Presné a trvalé označenie predmetov laserovým lúčom pre luxusný a nezmazateľný výsledok."
                gradientFrom="from-amber-500"
                gradientTo="to-orange-500"
                icon={Zap}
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
                            Cenník gravírovania
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Orientačné ceny pre najčastejšie produkty
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Ceny sú uvedené s DPH. Pre väčšie série reklamných predmetov ponúkame množstevné zľavy."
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
                            Čo všetko gravírujeme?
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { title: 'Kovové perá', desc: 'Ideálny darček pre klientov alebo zamestnancov.' },
                            { title: 'Termosky a fľaše', desc: 'Rotačné gravírovanie na valcovité predmety.' },
                            { title: 'Drevené dosky', desc: 'Vypaľovanie loga do dreva pre rustikálny vzhľad.' },
                            { title: 'Sklenené poháre', desc: 'Jemné zmatnenie skla pre elegantný efekt.' },
                            { title: 'Kožené peňaženky', desc: 'Decentné značenie do kože.' },
                            { title: 'Výrobné štítky', desc: 'Technické značenie odolné voči prostrediu.' },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-4"
                            >
                                <Zap size={24} className="text-amber-500 flex-shrink-0" />
                                <div>
                                    <h3 className="text-lg font-bold text-neutral-900">{item.title}</h3>
                                    <p className="text-sm text-neutral-500">{item.desc}</p>
                                </div>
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
                            Máte predmet na gravírovanie?
                        </h2>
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
