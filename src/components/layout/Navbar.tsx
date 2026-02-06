import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Domov', path: '/' },
        { name: 'Služby', path: '/sluzby' },
        { name: 'Pečiatky', path: '/sluzby/vyroba-peciatok' },
        { name: 'Tričká', path: '/sluzby/potlac-triciek' },
        { name: 'Portfólio', path: '/portfolio' },
        { name: 'Obchod', path: '/obchod' }, // Added Shop link as per plan
        { name: 'Kontakt', path: '/kontakt' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="z-50">
                    <Logo />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-neutral-900 font-medium hover:text-azure-blue transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/kontakt">
                        <Button size="sm" variant="primary">Nezáväzná ponuka</Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden z-50 p-2 text-neutral-900"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
                        >
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-3xl font-black tracking-tight text-neutral-900 hover:text-neon-pink"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};
