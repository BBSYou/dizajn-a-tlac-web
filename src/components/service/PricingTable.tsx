import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface PricingTier {
    name: string;
    price: string;
    period?: string;
    features: string[];
    highlight?: boolean;
}

interface PricingTableProps {
    tiers: PricingTier[];
    note?: string;
}

export const PricingTable: React.FC<PricingTableProps> = ({ tiers, note }) => {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tiers.map((tier, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className={`relative bg-white border-2 p-8 ${tier.highlight
                                ? 'border-neon-pink shadow-xl scale-105'
                                : 'border-neutral-200 hover:border-neutral-900'
                            } transition-all duration-300`}
                    >
                        {tier.highlight && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-pink text-white px-4 py-1 text-sm font-bold">
                                NAJPOPULÁRNEJŠIE
                            </div>
                        )}

                        {/* Tier Name */}
                        <h3 className="font-black text-2xl tracking-tight mb-2">
                            {tier.name}
                        </h3>

                        {/* Price */}
                        <div className="mb-6">
                            <span className="text-5xl font-black text-neutral-900">
                                {tier.price}
                            </span>
                            {tier.period && (
                                <span className="text-neutral-600 ml-2">
                                    {tier.period}
                                </span>
                            )}
                        </div>

                        {/* Features */}
                        <ul className="space-y-3 mb-8">
                            {tier.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <Check
                                        size={20}
                                        className="text-azure-blue flex-shrink-0 mt-0.5"
                                    />
                                    <span className="text-neutral-700">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        {/* CTA Button */}
                        <a
                            href="/kontakt"
                            className={`block text-center py-3 px-6 font-bold transition-colors ${tier.highlight
                                    ? 'bg-neon-pink text-white hover:bg-pink-700'
                                    : 'bg-neutral-900 text-white hover:bg-neutral-700'
                                }`}
                        >
                            Objednať
                        </a>
                    </motion.div>
                ))}
            </div>

            {note && (
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center text-neutral-600 mt-8 italic"
                >
                    {note}
                </motion.p>
            )}
        </div>
    );
};
