import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
    id: number;
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        id: 1,
        question: 'Aké formáty súborov prijímate?',
        answer: 'Prijímame PDF, AI, EPS, PSD, PNG a JPG. Ak nie ste si istí formátom vášho súboru, neváhajte nás kontaktovať – radi poradíme a pomôžeme.',
    },
    {
        id: 2,
        question: 'Koľko trvá výroba a dodanie?',
        answer: 'Štandardná doba výroby je 3-5 pracovných dní. Pre naliehavé projekty ponúkame expresnú výrobu za 24-48 hodín za príplatok. Dopravu po Slovensku zabezpečíme do 1-2 dní.',
    },
    {
        id: 3,
        question: 'Môžete vytvoriť dizajn za mňa?',
        answer: 'Áno! Ku každej objednávke poskytujeme grafický návrh úplne zdarma. Opravy a úpravy robíme, kým nie ste 100% spokojní s výsledkom.',
    },
    {
        id: 4,
        question: 'Aká je minimálna objednávka?',
        answer: 'Minimálne množstvo závisí od produktu: vizitky od 50 ks, nálepky od 10 ks, tričká od 5 ks. Pre presné informácie o konkrétnom produkte nás neváhajte kontaktovať.',
    },
    {
        id: 5,
        question: 'Ako prebieha schvaľovanie dizajnu?',
        answer: 'Pošleme vám návrh e-mailom alebo cez WhatsApp. Môžete požiadať o ľubovoľné úpravy. Výroba sa spustí až po vašom finálnom schválení.',
    },
    {
        id: 6,
        question: 'Ponúkate vzorky pred veľkou objednávkou?',
        answer: 'Áno, môžeme vyrobiť testovaciu vzorku za zvýhodnenú cenu ešte pred finálnou výrobou celej série.',
    },
    {
        id: 7,
        question: 'Čo ak nie som spokojný s výsledkom?',
        answer: 'Garantujeme kvalitu našich produktov. Ak tlač nezodpovedá schválenému grafickému návrhu, produkt bezplatne opravíme alebo vrátíme peniaze.',
    },
    {
        id: 8,
        question: 'Ako môžem zaplatiť?',
        answer: 'Prijímame bankový prevod, hotovosť pri osobnom odbere, alebo dobierku. Pre firmy vystavujeme faktúru so splatnosťou 14 dní.',
    },
    {
        id: 9,
        question: 'Robíte dodanie do celého Slovenska?',
        answer: 'Áno, doručujeme kuriérom do celého Slovenska. Nad 50€ je doprava úplne zadarmo. Dodanie trvá 1-2 pracovné dni.',
    },
    {
        id: 10,
        question: 'Môžem si objednávku vyzdvihnúť osobne?',
        answer: 'Samozrejme! Návšteva našej prevádzky je možná po dohode. Ušetríte tak náklady na dopravu a môžete si produkt skontrolovať priamo na mieste.',
    },
];

export const FAQ: React.FC = () => {
    const [openId, setOpenId] = useState<number | null>(null);

    const toggleQuestion = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="py-24 bg-neutral-50">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                        Často kladené otázky
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Odpovede na najčastejšie otázky našich zákazníkov
                    </p>
                </motion.div>

                {/* FAQ Accordion */}
                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                            className="bg-white border-2 border-neutral-200 overflow-hidden"
                        >
                            {/* Question Button */}
                            <button
                                onClick={() => toggleQuestion(item.id)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
                            >
                                <span className="font-bold text-lg text-neutral-900 pr-4">
                                    {item.question}
                                </span>
                                <motion.div
                                    animate={{ rotate: openId === item.id ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0"
                                >
                                    <ChevronDown className="text-neutral-500" size={24} />
                                </motion.div>
                            </button>

                            {/* Answer */}
                            <AnimatePresence initial={false}>
                                {openId === item.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 pt-2 text-neutral-600 leading-relaxed border-t-2 border-neutral-100">
                                            {item.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Contact CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <p className="text-neutral-600 mb-4">
                        Nenašli ste odpoveď na vašu otázku?
                    </p>
                    <a
                        href="/kontakt"
                        className="inline-block px-8 py-4 bg-neutral-900 text-white font-bold hover:bg-neon-pink transition-colors duration-300"
                    >
                        Kontaktujte nás
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
