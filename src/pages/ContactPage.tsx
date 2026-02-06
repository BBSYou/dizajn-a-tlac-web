import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactInfo } from '../components/contact/ContactInfo';
import { Sparkles, MessageCircle } from 'lucide-react';

export const ContactPage: React.FC = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section
                ref={heroRef}
                className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"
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
                        <span className="text-white font-semibold">Sme tu pre vás</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6 text-white"
                    >
                        Poďme{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-gold via-neon-pink to-azure-blue">
                            spolupracovať
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium"
                    >
                        Máte otázky? Potrebujete cenovú ponuku?
                        <br />
                        Napíšte nám a ozveme sa vám čo najskôr.
                    </motion.p>
                </motion.div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
                        {/* Left Column - Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white border-2 border-neutral-100 p-8 md:p-10"
                        >
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-azure-blue to-blue-violet text-white px-4 py-2 rounded-full mb-4 font-bold">
                                    <MessageCircle size={20} />
                                    <span>KONTAKTNÝ FORMULÁR</span>
                                </div>
                                <h2 className="font-black text-3xl md:text-4xl tracking-tight mb-3">
                                    Napíšte nám
                                </h2>
                                <p className="text-neutral-600">
                                    Vyplňte formulár a my sa vám ozveme do 24 hodín.
                                </p>
                            </div>

                            <ContactForm />
                        </motion.div>

                        {/* Right Column - Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white border-2 border-neutral-100 p-8 md:p-10"
                        >
                            <div className="mb-8">
                                <h2 className="font-black text-3xl md:text-4xl tracking-tight mb-3">
                                    Kontaktné informácie
                                </h2>
                                <p className="text-neutral-600">
                                    Môžete nás kontaktovať aj priamo telefonicky alebo emailom.
                                </p>
                            </div>

                            <ContactInfo />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Map Section (Optional - Placeholder) */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                            Kde nás nájdete
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                            Navštívte nás v našej kancelárii v Žiline
                        </p>
                    </motion.div>

                    {/* Google Map */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-5xl mx-auto h-[450px] bg-neutral-100 border-2 border-neutral-200 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d84379.79251817658!2d18.6756646549503!3d49.20822607148866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47145ea0e704ea3d%3A0xe7268ca4221a716c!2s010%2001%20%C5%BDilina!5e0!3m2!1ssk!2ssk!4v1707260000000!5m2!1ssk!2ssk"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Map"
                            className="absolute inset-0"
                        ></iframe>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

// Import MapPin for the placeholder
