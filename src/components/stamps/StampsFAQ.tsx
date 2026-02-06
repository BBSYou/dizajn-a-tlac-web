import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
    question: string;
    answer: string;
}

const faqData: FAQ[] = [
    {
        question: 'Aký je rozdiel medzi Trodat a Modico pečiatkami?',
        answer: 'Trodat: Mechanický systém, ideálny pre dátumov ky, 6 farieb, osvedčená klasika. Modico: Flash technológia, 1200 DPI rozlíšenie, tichý, vodeodolný atrament, žiadna mechanika ktorá by sa mohla pokaziť.'
    },
    {
        question: 'Ako dlho trvá výroba pečiatky?',
        answer: 'Expresné zhotovenie: 30 minút - 2 hodiny (podľa objednávky). Štandardné zhotovenie: 1-2 pracovné dni. Drevené pečiatky: 2-3 pracovné dni.'
    },
    {
        question: 'Aké farby atramentu sú k dispozícii?',
        answer: 'Trodat: Čierna, modrá, červená, zelená, fialová, suchá (bez atramentu). Modico: Čierna, modrá, červená (olejový atrament - vodeodolný). Drevené podušky: Čierna, modrá, červená, zelená, fialová, oranžová.'
    },
    {
        question: 'Môžem si navrhnúť vlastný dizajn pečiatky?',
        answer: 'Áno! Pošlite nám svoj návrh (PDF, AI, PNG). Naši dizajnéri vám ho prispôsobia a dostanete náhľad pred výrobou zadarmo.'
    },
    {
        question: 'Ako dlho vydrží pečiatka?',
        answer: 'Trodat: Až 10 000 odtlačkov na podušku, podušky vymeniteľné. Modico: Až 15 000-20 000 odtlačkov, garantovaná 7-ročná životnosť atramentu. Drevené: Závisí od podušky, poduška vymeniteľná.'
    },
    {
        question: 'Aké sú možnosti doručenia?',
        answer: 'Osobný odber: zadarmo (ihneď pri výrobe). Kuriér na Slovensku: 3,90€ (1-2 dni). Slovenská pošta: 2,50€ (2-4 dni). Expresné doručenie: 7,90€ (do 24h).'
    },
    {
        question: 'Dá sa pečiatka opraviť alebo doplniť atrament?',
        answer: 'Trodat: Áno, náhradné podušky dostupné, jednoduchá výmena. Modico: Nie je potrebné, atrament vydrží 7 rokov. Drevené: Nové podušky vždy k dispozícii.'
    },
    {
        question: 'Akú maximálnu veľkosť pečiatky viete vyrobiť?',
        answer: 'Trodat: Až do 110×70mm (Professional 5211). Modico: Až do 106×56mm (Modico M15). Drevené: Akákoľvek veľkosť na mieru. Okrúhle: Priemer až Ø60mm.'
    }
];

const FAQItem: React.FC<{ faq: FAQ; index: number }> = ({ faq, index }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border-b border-gray-200 last:border-0"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-6 rounded-lg"
            >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                >
                    <ChevronDown className="w-6 h-6 text-primary-600" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                            {faq.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export const StampsFAQ: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Často kladené <span className="text-gradient">otázky</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Odpovede na najčastejšie otázky o pečiatkach
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    {faqData.map((faq, index) => (
                        <FAQItem key={index} faq={faq} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
