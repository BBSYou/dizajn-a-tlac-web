import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface CategoryCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    slug: string;
    gradient: string;
    productCount?: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
    title,
    description,
    icon: Icon,
    slug,
    gradient,
    productCount,
}) => {
    return (
        <Link to={`/obchod/${slug}`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 overflow-hidden cursor-pointer h-full"
            >
                {/* Gradient Background */}
                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

                {/* Content */}
                <div className="relative p-8">
                    {/* Icon */}
                    <div className={`inline-flex p-4 bg-gradient-to-br ${gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={40} className="text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="font-black text-2xl tracking-tight mb-3 group-hover:text-azure-blue transition-colors">
                        {title}
                    </h3>

                    {/* Description */}
                    <p className="text-neutral-600 mb-6 leading-relaxed min-h-[60px]">
                        {description}
                    </p>

                    {/* Product Count */}
                    {productCount && (
                        <p className="text-sm text-neutral-500 mb-4">
                            {productCount} produktov
                        </p>
                    )}

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-azure-blue font-bold group-hover:gap-4 transition-all">
                        <span>Zobraziť produkty</span>
                        <ArrowRight size={20} />
                    </div>
                </div>

                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </motion.div>
        </Link>
    );
};
