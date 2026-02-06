import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Stamp, Zap, Award, Clock, Palette, CheckCircle2 } from 'lucide-react';

export const VyrobaPeciatok = () => {
    const features = [
        { icon: Clock, title: 'Rýchla výroba', description: 'Väčšinu pečiatok vyrobíme do 24-48 hodín.' },
        { icon: Palette, title: 'Vlastný dizajn', description: 'Pečiatka presne podľa vašich predstáv vrátane loga.' },
        { icon: Award, title: 'Kvalitné materiály', description: 'Používame len overené a dlhotrvajúce materiály.' },
        { icon: Zap, title: 'Rôzne typy', description: 'Automatické, drevené, kovové, datumovky a číslovačky.' },
        { icon: CheckCircle2, title: 'Náhľad pred výrobou', description: 'Vždy dostanete náhľad na schválenie.' },
        { icon: Stamp, title: 'Náhradné podušky', description: 'Máme na sklade náhradné podušky vo všetkých farbách.' },
    ];

    const pricingTiers = [
        { name: 'Malá pečiatka', price: '8€', features: ['Do 20x20mm', 'Text alebo logo', 'Klasický odtlačok', 'Rýchla výroba', 'Dodanie do 48h'] },
        { name: 'Stredná pečiatka', price: '12€', features: ['Do 40x40mm', 'Text a logo', 'Ostrý odtlačok', 'Náhľad zdarma', 'Dodanie do 48h'], highlight: true },
        { name: 'Veľká pečiatka', price: '18€', features: ['Do 60x60mm', 'Komplexný dizajn', 'Prémiová kvalita', 'Náhradná poduška', 'Dodanie do 3 dní'] },
    ];

    const processSteps = [
        { number: '01', title: 'Výber typu', description: 'Vyberiete typ pečiatky, veľkosť a farbu tuša.' },
        { number: '02', title: 'Návrh textu', description: 'Pošlete nám text/logo, vytvoríme náhľad na schválenie.' },
        { number: '03', title: 'Výroba a dodanie', description: 'Po schválení vyrobíme a dodáme kuriérom.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="Výroba pečiatok" subtitle="TLAČ" description="Pečiatky na mieru - rýchlo, kvalitne, presne podľa vašich predstáv" gradientFrom="from-blaze-orange" gradientTo="to-orange-600" icon={Stamp} />
            <ServiceFeatures features={features} />

            {/* Typy pečiatok */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Typy pečiatok</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Vyrobíme akýkoľvek typ pečiatky</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { name: 'Automatické pečiatky', desc: 'Samofarbiacie, bez podušky', price: '15€ - 30€' },
                            { name: 'Drevené pečiatky', desc: 'Klasické s poduškou', price: '8€ - 18€' },
                            { name: 'Kovové pečiatky', desc: 'Prémiová kvalita', price: '25€ - 45€' },
                            { name: 'Datumovky', desc: 'S nastaviteľným dátumom', price: '20€' },
                            { name: 'Číslovačky', desc: 'Pre číslovanie dokumentov', price: '22€' },
                            { name: 'Okrúhle pečiatky', desc: 'Ø 20-50mm s logom', price: '12€ - 25€' },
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
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Transparentné ceny podľa veľkosti</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="S vlastným logom +5€. Expresné dodanie (24h) +10€. Farby tuša: čierna, modrá, červená, zelená." />
                </div>
            </section>

            <ProcessSteps steps={processSteps} />

            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady pečiatok</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1586864387634-4b1b8b6ab935?w=800', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800', 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?w=800', 'https://images.unsplash.com/photo-1590642916589-592bca10dfbf?w=800', 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800', 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-square bg-white p-8 border-2 border-neutral-100">
                                <img src={img} alt={`Stamp ${i + 1}`} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Potrebujete pečiatku?</h2>
                        <p className="text-xl text-neutral-300 mb-10">Kontaktujte nás pre nezáväznú ponuku</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
