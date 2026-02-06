import React from 'react';
import { motion } from 'framer-motion';

export const TermsPage: React.FC = () => {
    return (
        <div className="bg-white pt-24 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-8">Obchodné podmienky</h1>
                    <p className="text-neutral-500 mb-12">Platné od 1. 1. 2026</p>

                    <div className="prose prose-lg max-w-none text-neutral-600">
                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">1. Všeobecné ustanovenia</h3>
                        <p>
                            Tieto obchodné podmienky upravujú práva a povinnosti zmluvných strán vyplývajúce z kúpnej zmluvy uzatvorenej medzi predávajúcim (dizajn a tlač) a kupujúcim. Predmetom zmluvy je kúpa a predaj tovaru a služieb uvedených na webovej stránke elektronického obchodu predávajúceho.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">2. Objednávka a uzatvorenie zmluvy</h3>
                        <p>
                            Kupujúci si objednáva tovar alebo služby prostredníctvom webového formulára, telefonicky alebo e-mailom. Prijatie objednávky predávajúci potvrdí e-mailom, čím vzniká záväzný zmluvný vzťah. Pri zákazkovej výrobe (grafický dizajn, tlač na mieru) je objednávka záväzná až po odsúhlasení finálnej grafickej korektúry kupujúcim.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">3. Ceny a platobné podmienky</h3>
                        <p>
                            Všetky ceny sú uvádzané vrátane DPH (ak je predávajúci platcom DPH) a sú konečné. Cenu za tovar a služby môže kupujúci uhradiť:
                        </p>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li>Prevodom na bankový účet pred dodaním tovaru (zálohová faktúra).</li>
                            <li>V hotovosti pri osobnom odbere.</li>
                        </ul>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">4. Dodacie podmienky</h3>
                        <p>
                            Dodacia lehota závisí od typu produktu a náročnosti výroby. Štandardná doba dodania pre tlačoviny sú 3-5 pracovných dní od schválenia grafiky. Pri špecifických požiadavkách sa termín dohaduje individuálne. Tovar je možné prevziať osobne alebo doručiť kuriérom.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">5. Odstúpenie od zmluvy</h3>
                        <p>
                            V zmysle zákona o ochrane spotrebiteľa má kupujúci právo odstúpiť od zmluvy do 14 dní bez udania dôvodu pri tovare, ktorý nie je vyrobený na mieru. <strong>Pri tovare zhotovenom podľa osobitných požiadaviek spotrebiteľa (vlastná potlač, grafika na mieru) právo na odstúpenie od zmluvy nevzniká.</strong>
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">6. Reklamácie a záruka</h3>
                        <p>
                            Záručná doba je 24 mesiacov. Reklamácie sa uplatňujú písomne na adrese sídla predávajúceho alebo e-mailom. Predávajúci nezodpovedá za chyby v grafike, ktoré boli odsúhlasené kupujúcim pred tlačou (preklepy, farby na monitore vs. tlač).
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">7. Ochrana osobných údajov</h3>
                        <p>
                            Informácie o spracúvaní osobných údajov sú uvedené v samostatnej sekcii <a href="/ochrana-sukromia" className="text-azure-blue hover:underline">Ochrana súkromia</a>.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
