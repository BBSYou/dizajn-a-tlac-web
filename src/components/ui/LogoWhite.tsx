import React from 'react';
import { motion } from 'framer-motion';
import logoWhiteSvg from '../../assets/logo-white.svg';

export const LogoWhite: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <motion.img
            src={logoWhiteSvg}
            alt="Dizajn a Tlač"
            className={`h-10 w-auto ${className}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
        />
    );
};
