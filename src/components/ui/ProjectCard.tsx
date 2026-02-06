import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    category: string;
    imageSrc: string;
    client?: string;
    description?: string;
}

const categoryColors = {
    Dizajn: 'from-neon-pink to-pink-600',
    Tlač: 'from-blaze-orange to-orange-600',
    Marketing: 'from-azure-blue to-blue-600',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    category,
    imageSrc,
    client,
    description,
}) => {
    const colorClass = categoryColors[category as keyof typeof categoryColors] || 'from-neutral-600 to-neutral-800';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-white border-2 border-neutral-100 hover:border-neutral-900 transition-all duration-300 overflow-hidden cursor-pointer"
        >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden bg-neutral-100">
                <img
                    src={imageSrc}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 to-neutral-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <ExternalLink size={32} className="mx-auto mb-3" />
                        <p className="font-bold text-lg">View Project</p>
                    </div>
                </div>

                {/* Category Badge */}
                <div className={`absolute top-4 left-4 bg-gradient-to-r ${colorClass} text-white px-4 py-1 text-sm font-bold rounded-full`}>
                    {category}
                </div>
            </div>

            {/* Project Info */}
            <div className="p-6">
                <h3 className="font-black text-xl tracking-tight mb-2 group-hover:text-azure-blue transition-colors">
                    {title}
                </h3>
                {client && (
                    <p className="text-sm text-neutral-500 mb-2">
                        Client: <span className="font-semibold text-neutral-700">{client}</span>
                    </p>
                )}
                {description && (
                    <p className="text-neutral-600 text-sm line-clamp-2">{description}</p>
                )}
            </div>

            {/* Bottom Accent Line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClass} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
        </motion.div>
    );
};
