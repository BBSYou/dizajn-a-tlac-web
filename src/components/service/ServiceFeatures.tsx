import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface Feature {
    icon: React.ElementType;
    title: string;
    description: string;
}

interface ServiceFeaturesProps {
    features: Feature[];
    title?: string;
    subtitle?: string;
}

export const ServiceFeatures: React.FC<ServiceFeaturesProps> = ({
    features,
    title = 'Čo v cene dostanete?',
    subtitle = 'Komplexné riešenie všetkého, čo potrebujete',
}) => {
    return (
        <section className="py-24 bg-neutral-50">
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
                        {title}
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="bg-white p-8 border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 group"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 bg-gradient-to-br from-neon-pink to-azure-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Icon size={28} className="text-white" strokeWidth={2} />
                                </div>

                                {/* Title */}
                                <h3 className="font-black text-xl tracking-tight mb-3">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-neutral-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
