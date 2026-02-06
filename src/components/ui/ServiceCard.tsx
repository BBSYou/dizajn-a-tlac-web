import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: LucideIcon;
    imageSrc?: string;
    link: string;
    color: 'pink' | 'blue' | 'orange' | 'violet';
}

const colorClasses = {
    pink: 'from-neon-pink to-pink-600',
    blue: 'from-azure-blue to-blue-600',
    orange: 'from-blaze-orange to-orange-600',
    violet: 'from-blue-violet to-purple-600',
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
    title,
    description,
    icon: Icon,
    imageSrc,
    link,
    color,
}) => {
    return (
        <Link to={link}>
            <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative h-full bg-white border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 overflow-hidden cursor-pointer"
            >
                {/* Icon/Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-neutral-50 to-neutral-100">
                    {imageSrc ? (
                        <img
                            src={imageSrc}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : Icon ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <Icon size={80} className={`text-${color} group-hover:scale-110 transition-transform duration-300`} />
                        </div>
                    ) : null}
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="font-black text-2xl tracking-tight mb-3 group-hover:text-azure-blue transition-colors">
                        {title}
                    </h3>
                    <p className="text-neutral-600 mb-4 line-clamp-3">{description}</p>

                    <div className="flex items-center gap-2 text-azure-blue font-semibold group-hover:gap-4 transition-all">
                        <span>Zistiť viac</span>
                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                </div>

                {/* Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClasses[color]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </motion.div>
        </Link>
    );
};
