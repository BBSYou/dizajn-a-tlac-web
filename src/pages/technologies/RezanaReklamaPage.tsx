import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    Scissors,
    Car,
    Maximize,
    Layers,
    Palette,
    ShieldCheck,
} from 'lucide-react';

export const RezanaReklamaPage: React.FC = () => {
    const features = [
        {
            icon: Scissors,
            title: 'Presný orez',
            description: 'Digitálny ploter vyreže akýkoľvek tvar s mikrometrovou presnosťou.',
        },
        {
            icon: Car,
            title: 'Polepy vozidiel',
            description: 'Od malého loga až po celopolep auta. Používame kvalitné polymerické fólie.',
        },
        {
            icon: Maximize,
            title: 'Veľké formáty',
            description: 'Šírka rezu až do 160 cm umožňuje výrobu veľkej reklamy bez nadpájania.',
        },
        {
            icon: Layers,
            title: 'Rôzne materiály',
            description: 'Lesklé, matné, reflexné, pieskové, fluorescenčné aj nažehľovacie fólie.',
        },
        {
            icon: ShieldCheck,
            title: 'Dlhá životnosť',
            description: 'Fólie odolné voči UV žiareniu, vode a mrazu s garanciou až 7 rokov.',
        },
        {
            icon: Palette,
            title: 'Široká farebná škála',
            description: 'Stovky odtieňov fólií ihneď k odberu vrátane metalických a špeciálnych.',
        },
    ];

    const pricingTiers = [
        {
            name: 'Nálepka na auto',
            price: 'od 10€',
            features: [
                'Exteriérová fólia',
                'Vrátane prenosovej fólie',
                'Jednoduchá aplikácia',
                'Dlhá životnosť',
                'Rôzne farby',
            ],
            highlight: true,
        },
        {
            name: 'Výklad / Tabuľa',
            price: 'od 25€/m²',
            features: [
                'Vrátane nalepenia',
                'Kombinácia farieb',
                'Možnosť tlače s orezom',
                'Zameranie zadarmo',
            ],
        },
        {
            name: 'Reklamná tabuľa',
            price: 'od 45€',
            features: [
                'Plastová doska 3-5mm',
                'Polep fóliou',
                'UV laminácia',
                'Vrátane materiálu',
                'Aj atypické tvary',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Grafický návrh',
            description: 'Pripravíme vektorovú grafiku (krivky), ktorá je nevyhnutná pre rezací ploter.',
        },
        {
            number: '02',
            title: 'Rezanie a separácia',
            description: 'Ploter vyreže motív a následne ručne odstránime nepotrebnú fóliu (separácia).',
        },
        {
            number: '03',
            title: 'Prenos',
            description: 'Na motív aplikujeme prenosovú fóliu, ktorá umožní nalepenie celého nápisu naraz.',
        },
    ];

    return (
        <div className="bg-white">
            <ServiceHero
                title="Rezaná reklama"
                subtitle="TECHNOLÓGIE"
                description="Polepy áut, výkladov, reklamných tabúľ a textilu pomocou presného vyrezávania fólií."
                gradientFrom="from-pink-600"
                gradientTo="to-rose-600"
                icon={Scissors}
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
                            Cenník polepov
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Ceny závisia od veľkosti plochy a typu použitej fólie
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Pre presnú kalkuláciu, najmä pri polepoch vozidiel, nás prosím kontaktujte."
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
                            Možnosti využitia
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { title: 'Branding vozidiel', desc: 'Mobilná reklama na vašom firemnom aute.' },
                            { title: 'Výklady obchodov', desc: 'Otváracie hodiny, logá, akcie na sklo.' },
                            { title: 'Orientačné systémy', desc: 'Šípky, označenie dverí a kancelárií.' },
                            { title: 'Reklamné tabule', desc: 'Exteriérové pútače a navigačné tabule.' },
                            { title: 'Nažehľovačky', desc: 'Potlač textilu flex a flock fóliou.' },
                            { title: 'Interiérový dizajn', desc: 'Dekoratívne polepy stien a nábytku.' },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100"
                            >
                                <Scissors size={24} className="text-rose-600 mb-4" />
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
                            Zviditeľnite sa
                        </h2>
                        <a href="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12">
                                Chcem polep
                            </Button>
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
