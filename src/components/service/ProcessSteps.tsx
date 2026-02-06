import React from 'react';
import { motion } from 'framer-motion';

interface ProcessStep {
    number: string;
    title: string;
    description: string;
}

interface ProcessStepsProps {
    steps: ProcessStep[];
}

export const ProcessSteps: React.FC<ProcessStepsProps> = ({ steps }) => {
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
                        Ako to funguje?
                    </h2>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Jednoduchý proces od objednávky po dodanie
                    </p>
                </motion.div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="relative text-center"
                        >
                            {/* Step Number */}
                            <div className="relative inline-block mb-6">
                                <div className="w-20 h-20 bg-gradient-to-br from-neon-pink to-azure-blue flex items-center justify-center">
                                    <span className="text-white text-3xl font-black">
                                        {step.number}
                                    </span>
                                </div>
                                {/* Connector Line (except last) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-neon-pink to-azure-blue" />
                                )}
                            </div>

                            {/* Step Content */}
                            <h3 className="font-black text-2xl tracking-tight mb-3">
                                {step.title}
                            </h3>
                            <p className="text-neutral-600 leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
