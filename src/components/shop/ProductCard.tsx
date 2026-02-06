import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

interface ProductCardProps {
    name: string;
    price?: string;
    imageSrc: string;
    description?: string;
    delay?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    name,
    price,
    imageSrc,
    description,
    delay = 0,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -8 }}
            className="group bg-white border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 overflow-hidden"
        >
            {/* Product Image */}
            <div className="relative h-64 overflow-hidden bg-neutral-50">
                <img
                    src={imageSrc}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            {/* Product Info */}
            <div className="p-6">
                <h3 className="font-black text-xl tracking-tight mb-2 group-hover:text-azure-blue transition-colors">
                    {name}
                </h3>

                {description && (
                    <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                        {description}
                    </p>
                )}

                {/* Price */}
                <div className="mb-4">
                    {price ? (
                        <p className="text-2xl font-black text-neutral-900">
                            {price}
                        </p>
                    ) : (
                        <p className="text-sm text-neutral-500 italic">
                            Cena na vyžiadanie
                        </p>
                    )}
                </div>

                {/* Contact Button */}
                <a href="/kontakt">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-azure-blue to-blue-violet text-white font-bold py-3 px-6 flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                    >
                        <Mail size={18} />
                        <span>Kontaktovať</span>
                    </motion.button>
                </a>
            </div>
        </motion.div>
    );
};
