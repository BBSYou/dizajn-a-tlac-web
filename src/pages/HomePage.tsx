import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ServiceCard } from '../components/ui/ServiceCard';
import { PortfolioCarousel } from '../components/sections/PortfolioCarousel';
import { Benefits } from '../components/sections/Benefits';
import { Statistics } from '../components/sections/Statistics';
import { SocialProof } from '../components/sections/SocialProof';
import { FAQ } from '../components/sections/FAQ';
import { CheckCircle2 } from 'lucide-react';
import heroBg from '../assets/images/hero-bg.png';
import serviceDesign from '../assets/images/service-design.png';
import servicePrint from '../assets/images/service-print.png';
import serviceMarketing from '../assets/images/service-marketing.png';
import serviceShop from '../assets/images/service-shop.png';

export const HomePage: React.FC = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="bg-white">
            {/* Hero Section - Readiness Hook */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
                {/* Parallax Background */}
                <motion.div
                    style={{ y }}
                    className="absolute inset-0 z-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${heroBg})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white" />
                </motion.div>

                {/* Hero Content */}
                <motion.div
                    style={{ opacity }}
                    className="relative z-10 container mx-auto px-6 text-center"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white drop-shadow-2xl"
                    >
                        Ste pripravení vyniknúť
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-gold via-neon-pink to-azure-blue">
                            nad konkurenciou?
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium drop-shadow-lg"
                    >
                        Váš nápad si zaslúži profesionálny dizajn, kvalitnú tlač a efektívny marketing.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link to="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12 shadow-2xl">
                                Pripravení začať?
                            </Button>
                        </Link>
                        <a href="#sluzby">
                            <Button size="lg" variant="outline" className="text-lg px-12 bg-white/90 backdrop-blur-sm">
                                Naše služby
                            </Button>
                        </a>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70"
                >
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-3 bg-white/70 rounded-full" />
                    </div>
                </motion.div>
            </section>

            {/* Services Overview */}
            <section id="sluzby" className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Naše služby
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Od nápadu po realizáciu. Všetko na jednom mieste.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <ServiceCard
                                title="Dizajn"
                                description="3D modelovanie, logo, firemná identita, grafický dizajn a produktová fotografia."
                                imageSrc={serviceDesign}
                                link="/sluzby#dizajn"
                                color="pink"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <ServiceCard
                                title="Tlač"
                                description="Firemné tlačoviny, veľkoformátová tlač, nálepky, potlač textilu a reklamné tabule."
                                imageSrc={servicePrint}
                                link="/sluzby#tlac"
                                color="orange"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <ServiceCard
                                title="Marketing"
                                description="Tvorba webstránok, správa sociálnych sietí, online kampane a e-mail marketing."
                                imageSrc={serviceMarketing}
                                link="/sluzby#marketing"
                                color="blue"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <ServiceCard
                                title="Obchod"
                                description="Nálepky, textil, kalendáre, diáre, písacie potreby a reklamné predmety."
                                imageSrc={serviceShop}
                                link="/obchod"
                                color="violet"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Portfolio Carousel */}
            <PortfolioCarousel />

            {/* Benefits/USP Section */}
            <Benefits />

            {/* Process Section - Process Hook */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Náš overený 3-krokový proces
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Jednoduchý, transparentný a zaručuje výsledky
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                        {[
                            {
                                step: '01',
                                title: 'Navrhneme',
                                description: 'Dizajn presne podľa vašich predstáv. Neobmedzené revízie až kým nebudete spokojní.',
                                color: 'from-neon-pink to-blue-violet',
                            },
                            {
                                step: '02',
                                title: 'Vytlačíme',
                                description: 'Prémiovou technológiou s garanciou kvality. Používame len najlepšie materiály.',
                                color: 'from-amber-gold to-blaze-orange',
                            },
                            {
                                step: '03',
                                title: 'Doručíme',
                                description: 'Namontujeme alebo doručíme priamo k vám. Rýchlo, spoľahlivo, profesionálne.',
                                color: 'from-azure-blue to-blue-violet',
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative group"
                            >
                                <div className="absolute -top-6 -left-6 text-8xl font-black text-neutral-100 group-hover:text-neutral-200 transition-colors">
                                    {item.step}
                                </div>
                                <div className="relative bg-neutral-50 p-8 border-2 border-neutral-100 group-hover:border-neutral-900 transition-all">
                                    <div className="flex items-center gap-3 mb-4">
                                        <CheckCircle2 className="text-azure-blue" size={28} />
                                        <h3 className="font-black text-2xl tracking-tight">{item.title}</h3>
                                    </div>
                                    <p className="text-neutral-600 leading-relaxed">{item.description}</p>
                                    <div className={`mt-6 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <Statistics />

            {/* Social Proof - Testimonials & Client Logos */}
            <SocialProof />

            {/* FAQ Section */}
            <FAQ />

            {/* CTA Section - Readiness Hook */}
            <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-pink via-azure-blue to-blue-violet animate-pulse" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-6">
                            Pripravení transformovať
                            <br />
                            vaše nápady?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Nezáväzná konzultácia zdarma. Odpovieme do 24 hodín.
                        </p>
                        <Link to="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12 shadow-2xl">
                                Kontaktujte nás
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};
