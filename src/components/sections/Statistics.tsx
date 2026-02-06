import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

interface Statistic {
    id: number;
    value: number;
    suffix: string;
    label: string;
}

const statistics: Statistic[] = [
    {
        id: 1,
        value: 1500,
        suffix: '+',
        label: 'Realizovaných projektov',
    },
    {
        id: 2,
        value: 10,
        suffix: '+',
        label: 'Rokov na trhu',
    },
    {
        id: 3,
        value: 98,
        suffix: '%',
        label: 'Spokojných zákazníkov',
    },
    {
        id: 4,
        value: 48,
        suffix: 'h',
        label: 'Priemerná doba dodania',
    },
];

interface CounterProps {
    target: number;
    suffix: string;
    duration?: number;
}

const Counter: React.FC<CounterProps> = ({ target, suffix, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number | null = null;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

            // Easing function for smooth animation
            const easeOutQuad = (t: number) => t * (2 - t);
            const currentCount = Math.floor(easeOutQuad(progress) * target);

            setCount(currentCount);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, target, duration]);

    return (
        <span ref={ref} className="font-black text-5xl md:text-6xl lg:text-7xl tracking-tighter">
            {count.toLocaleString()}{suffix}
        </span>
    );
};

export const Statistics: React.FC = () => {
    return (
        <section className="py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-black text-4xl md:text-6xl tracking-tight mb-4">
                        Dôverujú nám
                    </h2>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                        Čísla, ktoré hovoria za nás
                    </p>
                </motion.div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {statistics.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="text-center"
                        >
                            <div className="mb-4 text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-azure-blue">
                                <Counter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-neutral-300 text-lg font-medium tracking-tight">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
