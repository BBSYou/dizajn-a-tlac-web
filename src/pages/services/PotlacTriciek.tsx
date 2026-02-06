import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Shirt, TrendingDown, Palette, Zap, Award, Shield } from 'lucide-react';

export const PotlacTriciek = () => {
    const features = [
        { icon: Palette, title: 'Vlastný dizajn', description: 'Navrhneme grafiku alebo spracujeme váš podklad zdarma.' },
        { icon: Shield, title: 'Značkové tričká', description: 'Fruit of the Loom, Gildan - kvalita, ktorá vydrží.' },
        { icon: Zap, title: 'Rôzne techniky', description: 'Sieťotlač, DTG, flex/flock - vyberieme najlepšiu pre vás.' },
        { icon: TrendingDown, title: 'Množstvové zľavy', description: 'Čím viac objednáte, tým nižšia cena za kus.' },
        { icon: Award, title: 'Odolná tlač', description: 'Tlač vydrží stovky praní bez poškodenia.' },
        { icon: Shirt, title: 'Široký výber', description: 'Všetky farby, veľkosti XS-5XL, aj detské.' },
    ];

    const pricingTiers = [
        { name: '1-5 kusov', price: '12€/ks', features: ['Značkové tričká', '1 farba tlače', 'Dizajn zdarma', 'Sieťotlač', 'Dodanie do 5 dní'] },
        { name: '20-50 kusov', price: '8€/ks', features: ['Značkové tričká', '1-2 farby tlače', 'Dizajn zdarma', 'Prémiová tlač', 'Dodanie do 7 dní'], highlight: true },
        { name: '100+ kusov', price: '6€/ks', features: ['Značkové tričká', 'Viac farieb tlače', 'Dizajn na mieru', 'Najlepšia cena', 'Individuálna dohoda'] },
    ];

    const processSteps = [
        { number: '01', title: 'Výber', description: 'Vyberiete typ tričiek, farby, veľkosti a techniku potlače.' },
        { number: '02', title: 'Dizajn', description: 'Vytvoríme návrh potlače a pošleme vám na schválenie.' },
        { number: '03', title: 'Potlač', description: 'Vytlačíme tričká kvalitnou technikou a dodáme kuriérom.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Potlač tričiek" subtitle="TLAČ" description="Tričká s vlastnou potlačou - od 1 kusu až po tisíce" gradientFrom="from-blaze-orange" gradientTo="to-orange-600" icon={Shirt} />
            <ServiceFeatures features={features} />

            {/* Typy tričiek */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Typy tričiek</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Široký výber pre každú príležitosť</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { name: 'Basic tričká', desc: 'Klasické bavlnené tričká', price: 'od 6€/ks' },
                            { name: 'Prémiové tričká', desc: 'Vyššia gramáž, lepší strih', price: 'od 9€/ks' },
                            { name: 'Dlhý rukáv', desc: 'Tričká s dlhým rukávom', price: 'od 10€/ks' },
                            { name: 'Tank topy', desc: 'Letné tričká bez rukávov', price: 'od 7€/ks' },
                            { name: 'Detské tričká', desc: 'Veľkosti 98-164', price: 'od 5€/ks' },
                            { name: 'Organic cotton', desc: 'Ekologická bavlna', price: 'od 11€/ks' },
                        ].map((type, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white p-6 border-2 border-neutral-100 hover:border-blaze-orange transition-colors">
                                <h3 className="font-bold text-xl mb-2">{type.name}</h3>
                                <p className="text-neutral-600 mb-4">{type.desc}</p>
                                <p className="text-2xl font-black text-blaze-orange">{type.price}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Ceny podľa množstva - čím viac, tým lacnejšie</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Ceny platia pre potlač 1 farebného dizajnu na prednú stranu. Potlač na zadnú stranu +3€. Viacfarebná tlač +2€ za každú farbu." />

                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 max-w-4xl mx-auto">
                        <h3 className="font-black text-3xl tracking-tight mb-8 text-center">Kompletný cenník podľa počtu</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[
                                { qty: '1-5 ks', price: '12€/ks' },
                                { qty: '6-10 ks', price: '10€/ks' },
                                { qty: '11-20 ks', price: '9€/ks' },
                                { qty: '21-50 ks', price: '8€/ks' },
                                { qty: '51-100 ks', price: '7€/ks' },
                                { qty: '100+ ks', price: '6€/ks' },
                            ].map((tier, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center justify-between p-4 bg-neutral-50 border-2 border-neutral-100">
                                    <span className="font-bold">{tier.qty}</span>
                                    <span className="text-xl font-black text-blaze-orange">{tier.price}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <ProcessSteps steps={processSteps} />

            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Ukážky potlače</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800', 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square">
                                <img src={img} alt={`Tshirt ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Objednajte potlač tričiek</h2>
                        <p className="text-xl text-neutral-300 mb-10">Nezáväzná cenová ponuka do 24 hodín</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
