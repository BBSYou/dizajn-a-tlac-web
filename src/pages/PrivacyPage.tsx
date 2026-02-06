import React from 'react';
import { motion } from 'framer-motion';

export const PrivacyPage: React.FC = () => {
    return (
        <div className="bg-white pt-24 pb-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-8">Ochrana osobných údajov</h1>
                    <p className="text-neutral-500 mb-12">Platné od 1. 1. 2026</p>

                    <div className="prose prose-lg max-w-none text-neutral-600">
                        <p className="lead text-lg mb-8">
                            Vaše súkromie berieme vážne. Tento dokument vysvetľuje, ako zhromažďujeme, používame a chránime vaše osobné údaje v súlade s nariadením GDPR a zákonom o ochrane osobných údajov.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">1. Prevádzkovateľ</h3>
                        <p>
                            Prevádzkovateľom webovej stránky a spracovateľom osobných údajov je spoločnosť <strong>dizajn a tlač</strong> (doplniť právnu formu, IČO, sídlo). Kontakt: <a href="mailto:grafik@dizajnatlac.sk" className="text-azure-blue hover:underline">grafik@dizajnatlac.sk</a>.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">2. Aké údaje zbierame a prečo</h3>
                        <ul className="list-disc pl-6 mb-4 space-y-2">
                            <li><strong>Identifikačné údaje:</strong> Meno, priezvisko, názov firmy, IČO, DIČ (pre účely vystavenia faktúry a plnenia zmluvy).</li>
                            <li><strong>Kontaktné údaje:</strong> E-mail, telefónne číslo, adresa (pre účely komunikácie a doručenia tovaru).</li>
                            <li><strong>Údaje z komunikácie:</strong> E-mailová komunikácia, súbory zaslané na tlač (pre účely realizácie zákazky).</li>
                        </ul>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">3. Doba uchovávania údajov</h3>
                        <p>
                            Osobné údaje uchovávame len po dobu nevyhnutnú na splnenie účelu, pre ktorý boli získané, alebo po dobu vyžadovanú zákonom (napr. archivácia účtovných dokladov po dobu 10 rokov).
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">4. Poskytovanie údajov tretím stranám</h3>
                        <p>
                            Vaše údaje nepredávame ani neposkytujeme tretím stranám na marketingové účely. Údaje môžu byť poskytnuté len subjektom, ktoré sú nevyhnutné pre plnenie zmluvy (napr. kuriérska spoločnosť, externá účtovná firma) alebo ak to vyžaduje zákon.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">5. Práva dotknutých osôb</h3>
                        <p>
                            Máte právo požadovať prístup k svojim osobným údajom, ich opravu, vymazanie alebo obmedzenie spracúvania. Máte tiež právo namietať proti spracúvaniu a právo na prenosnosť údajov. V prípade pochybností o zákonnosti spracúvania máte právo podať sťažnosť na Úrad na ochranu osobných údajov SR.
                        </p>

                        <h3 className="text-neutral-900 font-bold text-xl mt-8 mb-4">6. Cookies</h3>
                        <p>
                            Naša webová stránka používa súbory cookies na zabezpečenie správneho fungovania stránky a na analytické účely (Google Analytics). Používaním stránky súhlasíte s ich používaním. Nastavenie cookies môžete zmeniť vo vašom internetovom prehliadači.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
