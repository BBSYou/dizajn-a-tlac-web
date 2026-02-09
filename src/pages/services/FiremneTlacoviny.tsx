import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import {
    FileText,
    Palette,
    Zap,
    Shield,
    Award,
    Package,
} from 'lucide-react';

export const FiremneTlacovinyPage: React.FC = () => {
    const features = [
        {
            icon: Palette,
            title: 'Dizajn zdarma',
            description: 'Profesionálny grafický návrh priamo v cene. Opravy robíme, kým nie ste spokojní.',
        },
        {
            icon: Zap,
            title: 'Expresná tlač',
            description: 'Potrebujete to urgentne? Zabezpečíme expresnú výrobu za 24-48 hodín.',
        },
        {
            icon: Shield,
            title: 'Prémiové materiály',
            description: 'Používame iba kvalitný papier hrúbky 350g s matnou alebo lesklou fóliou.',
        },
        {
            icon: Award,
            title: 'Najvyššia kvalita',
            description: 'Moderná digitálna tlač s ostrými farbami a presným prevedením.',
        },
        {
            icon: Package,
            title: 'Doprava zdarma',
            description: 'Nad 50€ doručíme kuriérom po celom Slovensku úplne zdarma.',
        },
        {
            icon: FileText,
            title: 'Rôzne formáty',
            description: 'Štandardné i netradičné rozmery. Obojstranná alebo jednostranná tlač.',
        },
    ];

    const pricingTiers = [
        {
            name: 'Vizitky 50 ks',
            price: '25€',
            features: [
                '90 x 50 mm (štandard)',
                'Papier 350g matný/lesklý',
                'Jednostranná alebo obojstranná',
                'Dizajn zdarma',
                'Dodanie do 5 dní',
            ],
        },
        {
            name: 'Vizitky 100 ks',
            price: '35€',
            features: [
                '90 x 50 mm (štandard)',
                'Papier 350g matný/lesklý',
                'Jednostranná alebo obojstranná',
                'Dizajn zdarma',
                'Dodanie do 5 dní',
            ],
            highlight: true,
        },
        {
            name: 'Vizitky 500 ks',
            price: '90€',
            features: [
                '90 x 50 mm (štandard)',
                'Papier 350g matný/lesklý',
                'Jednostranná alebo obojstranná',
                'Dizajn zdarma',
                'Dodanie do 5 dní',
            ],
        },
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Kontakt',
            description: 'Napíšte nám alebo zavolajte. Dohodneme si detaily objednávky a požiadavky.',
        },
        {
            number: '02',
            title: 'Návrh',
            description: 'Vytvoríme vám profesionálny dizajn. Opravy robíme, kým nie ste spokojní.',
        },
        {
            number: '03',
            title: 'Tlač & Dodanie',
            description: 'Po schválení vytlačíme a doručíme kuriérom alebo osobný odber.',
        },
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <ServiceHero
                title="Firemné tlačoviny"
                subtitle="TLAČ"
                description="Reprezentatívne vizitky, hlavičkové papiere a obálky, ktoré budujú dôveru a profesionalitu"
                gradientFrom="from-blaze-orange"
                gradientTo="to-orange-600"
                icon={FileText}
            />

            {/* Features Section */}
            <ServiceFeatures
                features={features}
                title="Čo v cene dostanete?"
                subtitle="Komplexné riešenie od návrhu po dodanie"
            />

            {/* Pricing Section */}
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Cenník vizitiek
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Transparentné ceny bez skrytých poplatkov
                        </p>
                    </motion.div>

                    <PricingTable
                        tiers={pricingTiers}
                        note="Ceny sú uvedené s DPH. Pre veľké množstvá nad 1000 ks vyžiadajte individuálnu cenovú ponuku."
                    />

                    {/* Additional Products */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 max-w-4xl mx-auto"
                    >
                        <h3 className="font-black text-3xl tracking-tight mb-8 text-center">
                            Ďalšie firemné tlačoviny
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { name: 'Katalógy (10 ks)', price: '80€' },
                                { name: 'Hlavičkový papier A4 (100 ks)', price: '40€' },
                                { name: 'Hlavičkový papier A4 (500 ks)', price: '120€' },
                                { name: 'Obálky (100 ks)', price: '50€' },
                                { name: 'Obálky (500 ks)', price: '150€' },
                                { name: 'Prezentačné zložky (50 ks)', price: '200€' },
                                { name: 'Prezentačné zložky (100 ks)', price: '350€' },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="flex items-center justify-between p-4 bg-neutral-50 border-2 border-neutral-100 hover:border-neutral-900 transition-colors"
                                >
                                    <span className="font-bold text-neutral-900">{item.name}</span>
                                    <span className="text-2xl font-black text-blaze-orange">{item.price}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Process Steps */}
            <ProcessSteps steps={processSteps} />

            {/* Example Gallery Section */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Príklady našich prác
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Pozrite si ukážky vizitiek, ktoré sme vytvorili pre našich klientov
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800',
                            'https://images.unsplash.com/photo-1611244419377-b0a760c19719?w=800',
                            'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=800',
                            'https://images.unsplash.com/photo-1590650213165-d5f24ecaf32a?w=800',
                            'https://images.unsplash.com/photo-1561840516-a58072e2ffbd?w=800',
                            'https://images.unsplash.com/photo-1530024174633-63ada8b2e0c0?w=800',
                        ].map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden aspect-[3/2] cursor-pointer"
                            >
                                <img
                                    src={image}
                                    alt={`Príklad vizitky ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Mini Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-black text-4xl md:text-5xl tracking-tight mb-4">
                            Časté otázky
                        </h2>
                    </motion.div>

                    <div className="space-y-6">
                        {[
                            {
                                q: 'Aké formáty súborov prijímate?',
                                a: 'PDF, AI, EPS, PSD, PNG, JPG. Ak máte vlastný dizajn, pošlite nám ho. Ak nie, vytvoríme vám ho zdarma.',
                            },
                            {
                                q: 'Koľko trvá výroba?',
                                a: 'Štandardne 3-5 pracovných dní. Expresná výroba za 24-48 hodín je dostupná za príplatok.',
                            },
                            {
                                q: 'Aké sú možnosti papiera?',
                                a: 'Používame kvalitný karton 350g s matnou alebo lesklou fóliou. Na požiadavku aj iné materiály.',
                            },
                            {
                                q: 'Čo ak potrebujem iný rozmer?',
                                a: 'Vyrábame aj neštandardné rozmery. Kontaktujte nás pre cenovú ponuku.',
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-neutral-50 p-6 border-2 border-neutral-100"
                            >
                                <h3 className="font-bold text-xl mb-2 text-neutral-900">
                                    {item.q}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {item.a}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">
                            Pripravení objednať?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Získajte nezáväznú cenovú ponuku do 24 hodín
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/kontakt">
                                <Button size="lg" variant="primary" className="text-lg px-12">
                                    Nezáväzná ponuka
                                </Button>
                            </a>
                            <a href="tel:+421123456789">
                                <Button size="lg" variant="outline" className="text-lg px-12 bg-white/10">
                                    Zavolať +421 123 456 789
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
