import React from 'react';
import { motion } from 'framer-motion';
import logoSvg from '../../assets/logo.svg';

export const Logo: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <motion.img
            src={logoSvg}
            alt="Dizajn a Tlač"
            className={`h-10 w-auto ${className}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
        />
    );
};
