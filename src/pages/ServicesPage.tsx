import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import {
    Palette,
    Layers,
    Camera,
    Box,
    Printer,
    FileText,
    Sticker,
    Shirt,
    SignpostBig,
    Globe,
    Share2,
    Target,
    Mail,
    CheckCircle2,
    Sparkles,
    Stamp,
    Cpu,
    Zap,
    Scissors,
    PaintBucket,
} from 'lucide-react';

interface ServiceItemProps {
    icon: React.ElementType;
    title: string;
    description: string;
    benefits: string[];
    color: string;
    delay?: number;
    link?: string;
}

const ServiceItem: React.FC<ServiceItemProps> = ({
    icon: Icon,
    title,
    description,
    benefits,
    color,
    delay = 0,
    link,
}) => {
    const content = (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay }}
            className={`group relative bg-white border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 p-8 ${link ? 'cursor-pointer' : ''}`}
        >
            {/* Icon */}
            <div className={`inline-flex p-4 bg-gradient-to-br ${color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={40} className="text-white" />
            </div>

            {/* Title */}
            <h3 className="font-black text-2xl tracking-tight mb-4 group-hover:text-azure-blue transition-colors">
                {title}
            </h3>

            {/* Description */}
            <p className="text-neutral-600 mb-6 leading-relaxed">{description}</p>

            {/* Benefits */}
            <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className="text-azure-blue flex-shrink-0 mt-0.5" />
                        <span className="text-neutral-700">{benefit}</span>
                    </li>
                ))}
            </ul>

            {/* Accent Line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
        </motion.div>
    );

    if (link) {
        return <Link to={link}>{content}</Link>;
    }

    return content;
};

export const ServicesPage: React.FC = () => {
    const heroRef = useRef(null);
    const location = useLocation();
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // Handle hash navigation
    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    }, [location]);

    return (
        <div className="bg-white">
            {/* Hero Section - Problem Hook */}
            <section
                ref={heroRef}
                className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"
            >
                {/* Animated Background */}
                <motion.div
                    style={{ y }}
                    className="absolute inset-0 opacity-20"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-pink via-azure-blue to-blue-violet animate-pulse" />
                </motion.div>

                {/* Hero Content */}
                <motion.div
                    style={{ opacity }}
                    className="relative z-10 container mx-auto px-6 text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-white/20"
                    >
                        <Sparkles size={20} className="text-amber-gold" />
                        <span className="text-white font-semibold">Komplexné riešenia na jednom mieste</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white"
                    >
                        Potrebujete{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-gold via-neon-pink to-azure-blue">
                            profesionálny dizajn
                        </span>
                        <br />
                        alebo kvalitnú tlač?
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium"
                    >
                        Od kreatívneho nápadu cez profesionálny dizajn až po finálnu tlač a marketing.
                        <br />
                        Všetko pod jednou strechou.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <a href="#dizajn">
                            <Button size="lg" variant="primary" className="text-lg px-12 shadow-2xl">
                                Preskúmať služby
                            </Button>
                        </a>
                    </motion.div>
                </motion.div>
            </section>

            {/* Dizajn Services Section */}
            <section id="dizajn" className="py-24 bg-neutral-50 scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-neon-pink to-pink-600 text-white px-6 py-2 rounded-full mb-4 font-bold">
                            <Palette size={24} />
                            <span>DIZAJN</span>
                        </div>
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Kreativita, ktorá predáva
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Profesionálny dizajn, ktorý zaujme vašich zákazníkov a posilní vašu značku
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <ServiceItem
                            icon={Box}
                            title="3D Modelovanie"
                            description="Fotorealistické 3D vizualizácie vašich produktov, ktoré zaujmú ešte pred výrobou."
                            benefits={[
                                'Produktová vizualizácia pre e-shopy',
                                'Architektonické rendery a interiéry',
                                'Dizajn obalov a packaging',
                                'Animácie a prezentačné videá',
                            ]}
                            color="from-neon-pink to-pink-600"
                            delay={0.1}
                            link="/sluzby/3d-modelovanie"
                        />

                        <ServiceItem
                            icon={Layers}
                            title="Logo & Firemná Identita"
                            description="Vytvoríme vám jedinečnú vizuálnu identitu, ktorá vás odlíši od konkurencie."
                            benefits={[
                                'Originálny dizajn loga',
                                'Kompletný brand manual',
                                'Firemné farby a typografia',
                                'Aplikácia na všetky médiá',
                            ]}
                            color="from-neon-pink to-pink-600"
                            delay={0.2}
                            link="/sluzby/logo-firemna-identita"
                        />

                        <ServiceItem
                            icon={Palette}
                            title="Grafický Dizajn"
                            description="Marketingové materiály, ktoré zaujmú a presvedčia vašich zákazníkov."
                            benefits={[
                                'Letáky, brožúry a katalógy',
                                'Plagáty a billboardy',
                                'Grafika pre sociálne siete',
                                'Prezentácie a infografiky',
                            ]}
                            color="from-neon-pink to-pink-600"
                            delay={0.3}
                            link="/sluzby/graficky-dizajn"
                        />

                        <ServiceItem
                            icon={Camera}
                            title="Produktová Fotografia"
                            description="Profesionálne fotografie, ktoré zvýšia predaj vašich produktov."
                            benefits={[
                                'Produktové fotografie pre e-shop',
                                'Lifestyle a atmosférické zábery',
                                'Úprava a retuš fotografií',
                                'Fotografie pre katalógy a tlačoviny',
                            ]}
                            color="from-neon-pink to-pink-600"
                            delay={0.4}
                            link="/sluzby/produktova-fotografia"
                        />
                    </div>
                </div>
            </section>

            {/* Tlač Services Section */}
            <section id="tlac" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blaze-orange to-orange-600 text-white px-6 py-2 rounded-full mb-4 font-bold">
                            <Printer size={24} />
                            <span>TLAČ</span>
                        </div>
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Prémová kvalita tlače
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Moderná technológia a najlepšie materiály pre dokonalý výsledok
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <ServiceItem
                            icon={FileText}
                            title="Firemné Tlačoviny"
                            description="Reprezentatívne tlačoviny, ktoré budujú dôveru a profesionalitu."
                            benefits={[
                                'Vizitky',
                                'Katalógy, brožúry a letáky',
                                'Hlavičkové papiere a obálky',
                                'Zápisníky, formuláre a zakladače',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.1}
                            link="/sluzby/firemne-tlacoviny"
                        />

                        <ServiceItem
                            icon={Printer}
                            title="Veľkoformátová Tlač"
                            description="Tlač veľkých formátov pre maximálny vizuálny dojem."
                            benefits={[
                                'Bannery a roll-upy',
                                'Plagáty a billboardy',
                                'Polepy vozidiel',
                                'Výstavné stánky',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.2}
                            link="/sluzby/velkoformatova-tlac"
                        />

                        <ServiceItem
                            icon={Sticker}
                            title="Nálepky & Etikety"
                            description="Vlastné nálepky a etikety pre akýkoľvek účel."
                            benefits={[
                                'Produktové etikety',
                                'Propagačné nálepky',
                                'Nálepky na obaly',
                                'Rôzne tvary a materiály',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.3}
                            link="/sluzby/nalepky-etikety"
                        />

                        <ServiceItem
                            icon={Shirt}
                            title="Potlač Textilu"
                            description="Kvalitná potlač oblečenia a textilných produktov."
                            benefits={[
                                'Tričká a mikiny',
                                'Pracovné odevy',
                                'Propagačný textil',
                                'Tašky a batohy',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.4}
                            link="/sluzby/potlac-textilu"
                        />

                        <ServiceItem
                            icon={SignpostBig}
                            title="Reklamné Tabule"
                            description="Vonkajšie a vnútorné reklamné tabule na mieru."
                            benefits={[
                                'Svetelné reklamy',
                                'Smerové tabule',
                                'Firemné štíty',
                                'Montáž a inštalácia',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.5}
                            link="/sluzby/reklamne-tabule"
                        />

                        <ServiceItem
                            icon={Stamp}
                            title="Výroba Pečiatok"
                            description="Profesionálne pečiatky Trodat a Modico pre vašu firmu."
                            benefits={[
                                'Mechanické pečiatky Trodat',
                                'Flash technológia Modico',
                                'Expresná výroba',
                                'Vreckové a dátumové pečiatky',
                            ]}
                            color="from-blaze-orange to-orange-600"
                            delay={0.6}
                            link="/sluzby/vyroba-peciatok"
                        />
                    </div>
                </div>
            </section>

            {/* Marketing Services Section */}
            <section id="marketing" className="py-24 bg-neutral-50 scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-azure-blue to-blue-600 text-white px-6 py-2 rounded-full mb-4 font-bold">
                            <Target size={24} />
                            <span>MARKETING</span>
                        </div>
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Digitálny marketing, ktorý funguje
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Získajte viac zákazníkov a zvýšte predaj s našimi marketingovými službami
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <ServiceItem
                            icon={Globe}
                            title="Tvorba Webstránok"
                            description="Moderné, responzívne webstránky, ktoré konvertujú návštevníkov na zákazníkov."
                            benefits={[
                                'Responzívny dizajn pre všetky zariadenia',
                                'E-commerce a online obchody',
                                'Landing pages pre kampane',
                                'SEO optimalizácia',
                            ]}
                            color="from-azure-blue to-blue-600"
                            delay={0.1}
                            link="/sluzby/tvorba-webstranok"
                        />

                        <ServiceItem
                            icon={Share2}
                            title="Správa Sociálnych Sietí"
                            description="Budujeme vašu online prítomnosť a komunikujeme s vašimi zákazníkmi."
                            benefits={[
                                'Tvorba obsahu a grafiky',
                                'Pravidelné publikovanie',
                                'Community management',
                                'Analýza a reporty',
                            ]}
                            color="from-azure-blue to-blue-600"
                            delay={0.2}
                            link="/sluzby/sprava-socialnych-sieti"
                        />

                        <ServiceItem
                            icon={Target}
                            title="Online Kampane"
                            description="Cielené reklamné kampane, ktoré prinášajú merateľné výsledky."
                            benefits={[
                                'Google Ads kampane',
                                'Facebook a Instagram reklamy',
                                'Retargeting kampane',
                                'A/B testovanie a optimalizácia',
                            ]}
                            color="from-azure-blue to-blue-600"
                            delay={0.3}
                            link="/sluzby/online-kampane"
                        />

                        <ServiceItem
                            icon={Mail}
                            title="E-mail Marketing"
                            description="Efektívna komunikácia s vašimi zákazníkmi priamo do ich schránky."
                            benefits={[
                                'Dizajn newsletterov',
                                'Automatizované kampane',
                                'Segmentácia databázy',
                                'Analýza otváracích mier',
                            ]}
                            color="from-azure-blue to-blue-600"
                            delay={0.4}
                            link="/sluzby/email-marketing"
                        />
                    </div>
                </div>
            </section>

            {/* Technologies Section */}
            <section id="technologie" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-6 py-2 rounded-full mb-4 font-bold">
                            <Cpu size={24} />
                            <span>TECHNOLÓGIE</span>
                        </div>
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Naše technológie
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Disponujeme moderným strojovým parkom pre dosiahnutie najvyššej kvality.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <ServiceItem
                            icon={Cpu}
                            title="Digitálna Tlač"
                            description="Priama tlač na textil, banery a doskové materiály s výhodou rýchlosti a kvality bez nutnosti šablón."
                            benefits={[
                                'Kvalitná plnofarebná tlač aj od 1 kusu',
                                'Rýchle dodanie a flexibilita',
                                'Technológie: UV, DTF, DTG, Latex',
                                'Odolná tlač do interiéru aj exteriéru',
                            ]}
                            color="from-violet-600 to-indigo-600"
                            delay={0.1}
                            link="/sluzby/digitalna-tlac"
                        />

                        <ServiceItem
                            icon={Zap}
                            title="Gravírovanie Laserom"
                            description="Presné a trvalé označenie predmetov bezkontaktnou metódou pre elegantný a nezmazateľný výsledok."
                            benefits={[
                                'Vhodné pre drevo, sklo, kožu, gumu, kov',
                                'Extrémna presnosť a detailnosť',
                                'Odolné a nezmazateľné značenie',
                                'Možnosť rezania materiálov',
                            ]}
                            color="from-violet-600 to-indigo-600"
                            delay={0.2}
                            link="/sluzby/gravirovanie-laserom"
                        />

                        <ServiceItem
                            icon={Scissors}
                            title="Rezaná Reklama"
                            description="Presné vyrezávanie tvarov z fólií pre polepy áut, výkladov, reklamných tabúľ a potlač textilu."
                            benefits={[
                                'Široká škála farieb a typov fólií',
                                'Vysoká trvácnosť v exteriéri',
                                'Rezacia šírka až do 160 cm',
                                'Presný orez samolepiek',
                            ]}
                            color="from-violet-600 to-indigo-600"
                            delay={0.3}
                            link="/sluzby/rezana-reklama"
                        />

                        <ServiceItem
                            icon={PaintBucket}
                            title="Sieťotlač"
                            description="Tradičná technológia pre vysoko odolnú potlač textilu a reklamných predmetov, ideálna pre väčšie série."
                            benefits={[
                                'Vysoká odolnosť voči praniu',
                                'Výhodná cena pri väčších nákladoch',
                                'Špeciálne efekty (zlatá, 3D, reflexná)',
                                'Verná reprodukcia Pantone farieb',
                            ]}
                            color="from-violet-600 to-indigo-600"
                            delay={0.4}
                            link="/sluzby/sietotlac"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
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
                            Pripravení začať
                            <br />
                            váš projekt?
                        </h2>
                        <p className="text-xl text-neutral-300 mb-10">
                            Kontaktujte nás ešte dnes a získajte nezáväznú konzultáciu zdarma.
                            <br />
                            Odpovieme do 24 hodín.
                        </p>
                        <Link to="/kontakt">
                            <Button size="lg" variant="primary" className="text-lg px-12 shadow-2xl">
                                Kontaktujte nás
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section >
        </div >
    );
};
