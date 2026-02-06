import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Palette, CheckCircle2, Truck, Shield, Users } from 'lucide-react';

interface Benefit {
    id: number;
    icon: React.ElementType;
    title: string;
    description: string;
    color: string;
}

const benefits: Benefit[] = [
    {
        id: 1,
        icon: Zap,
        title: 'Expresná výroba',
        description: 'Hotové za 24-48 hodín. Nestíhate termín? Zabezpečíme expresnú výrobu.',
        color: 'text-amber-gold',
    },
    {
        id: 2,
        icon: Palette,
        title: 'Dizajn zdarma',
        description: 'Ku každej objednávke vytvoríme grafický návrh bez príplatku.',
        color: 'text-neon-pink',
    },
    {
        id: 3,
        icon: CheckCircle2,
        title: 'Neobmedzené revízie',
        description: 'Opravujeme návrh, kým nie ste 100% spokojní s výsledkom.',
        color: 'text-azure-blue',
    },
    {
        id: 4,
        icon: Truck,
        title: 'Doprava zadarmo',
        description: 'Nad 50€ doručíme kuriérom úplne zdarma po celom Slovensku.',
        color: 'text-blue-violet',
    },
    {
        id: 5,
        icon: Shield,
        title: 'Garancia kvality',
        description: 'Ak tlač nezodpovedá schválenému návrhu, opravíme alebo vrátíme peniaze.',
        color: 'text-blaze-orange',
    },
    {
        id: 6,
        icon: Users,
        title: 'Osobný prístup',
        description: 'Priamy kontakt s dizajnérom. Žiadne call centrá, len ľudia ktorí rozumejú vašim potrebám.',
        color: 'text-neon-pink',
    },
];

export const Benefits: React.FC = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                        Prečo práve my?
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Rozdiel, ktorý pocítite od prvého kontaktu až po finálny produkt
                    </p>
                </motion.div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div
                                key={benefit.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="group relative bg-neutral-50 p-8 border-2 border-neutral-100 hover:border-neutral-900 hover:shadow-lg transition-all duration-300 cursor-pointer"
                            >
                                {/* Icon */}
                                <div className="mb-6">
                                    <div className="w-14 h-14 bg-white border-2 border-neutral-200 group-hover:border-neutral-900 flex items-center justify-center transition-all duration-300">
                                        <Icon className={`${benefit.color} group-hover:scale-110 transition-transform duration-300`} size={28} strokeWidth={2} />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="font-black text-2xl tracking-tight mb-3 text-neutral-900">
                                    {benefit.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {benefit.description}
                                </p>

                                {/* Accent Line */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-neon-pink to-azure-blue group-hover:w-full transition-all duration-500" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
