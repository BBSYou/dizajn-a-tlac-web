import React from 'react';
import { motion } from 'framer-motion';
import { ServiceHero } from '../../components/service/ServiceHero';
import { ServiceFeatures } from '../../components/service/ServiceFeatures';
import { PricingTable } from '../../components/service/PricingTable';
import { ProcessSteps } from '../../components/service/ProcessSteps';
import { Button } from '../../components/ui/Button';
import { Mail, Users, TrendingUp, Zap, BarChart3, Award } from 'lucide-react';

export const EmailMarketingPage: React.FC = () => {
    const features = [
        { icon: Mail, title: 'Profesionálne newslettre', description: 'Atraktívne dizajny emailov, ktoré sa otvoria a prečítajú.' },
        { icon: Users, title: 'Segmentácia databázy', description: 'Správne správy správnym ľuďom v správny čas.' },
        { icon: Zap, title: 'Automatizácia', description: 'Automatické e-maily na základe akcií používateľov.' },
        { icon: TrendingUp, title: 'Vysoká otváracnosť', description: 'Optimalizované predmety a časy odoslania pre lepšie výsledky.' },
        { icon: BarChart3, title: 'Detailné analytics', description: 'Sledujeme open rate, click rate a konverzie.' },
        { icon: Award, title: 'GDPR compliant', description: 'Všetko v súlade s GDPR a ochranou osobných údajov.' },
    ];

    const pricingTiers = [
        { name: 'Dizajn newslettra', price: '150€', features: ['HTML email šablóna', 'Responzívny dizajn', '2 kolá revízií', 'Export pre váš systém', 'Jednorazový poplatok'] },
        { name: 'Automatizovaná kampaň', price: '400€', features: ['Stratégia kampane', 'Welcome/nurture séria', 'Nastavenie automatizácie', 'Integrácia so systémom', 'Jednorazový poplatok'], highlight: true },
        { name: 'Mesačná správa', price: '300€', period: '/mes', features: ['4 newslettre mesačne', 'Tvorba obsahu', 'Segmentácia databázy', 'A/B testing', 'Mesačné reporty'] },
    ];

    const processSteps = [
        { number: '01', title: 'Stratégia', description: 'Navrhneme typ kampaní a content plán pre vašu databázu.' },
        { number: '02', title: 'Dizajn a automatizácia', description: 'Vytvoríme šablóny a nastavíme automatizované toky.' },
        { number: '03', title: 'Odosielanie a analýza', description: 'Odosielame kampane a optimalizujeme podľa výsledkov.' },
    ];

    return (
        <div className="bg-white">
            <ServiceHero title="E-mail marketing" subtitle="MARKETING" description="Efektívna komunikácia s vašimi zákazníkmi priamo do ich schránky" gradientFrom="from-azure-blue" gradientTo="to-blue-600" icon={Mail} />
            <ServiceFeatures features={features} />
            <section id="cennik" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Cenník</h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">Investícia do emailovej komunikácie</p>
                    </motion.div>
                    <PricingTable tiers={pricingTiers} note="Ceny nezahŕňajú náklady na email marketing nástroj (Mailchimp, Sendinblue a pod.)." />
                </div>
            </section>
            <ProcessSteps steps={processSteps} />
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">Príklady newslettrov</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {['https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800', 'https://images.unsplash.com/photo-1579869847557-1f67382cc158?w=800', 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800', 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800', 'https://images.unsplash.com/photo-1586953208270-66f1e22678e2?w=800'].map((img, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden aspect-[3/4]">
                                <img src={img} alt={`Email ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">Začnite s e-mail marketingom</h2>
                        <p className="text-xl text-neutral-300 mb-10">Získajte nezáväznú ponuku a stratégiu</p>
                        <a href="/kontakt"><Button size="lg" variant="primary" className="text-lg px-12">Nezáväzná ponuka</Button></a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
