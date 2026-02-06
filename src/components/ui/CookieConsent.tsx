import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export const CookieConsent: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            // Show banner after a small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookieConsent', 'false');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.5, type: "spring", damping: 20 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
                >
                    <div className="max-w-7xl mx-auto bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl p-6 md:flex items-center justify-between gap-6">
                        <div className="text-neutral-300 md:max-w-2xl mb-6 md:mb-0">
                            <h3 className="text-white font-bold text-lg mb-2">🍪 Nastavenie súkromia</h3>
                            <p className="text-sm leading-relaxed">
                                Používame súbory cookies, aby sme vám zabezpečili čo najlepší zážitok z našej webovej stránky.
                                Kliknutím na "Prijať všetko" súhlasíte s používaním všetkých cookies.
                                Viac informácií nájdete v sekcii <Link to="/ochrana-sukromia" className="text-azure-blue hover:underline font-medium">Ochrana osobných údajov</Link>.
                            </p>
                        </div>
                        <div className="flex gap-4 shrink-0">
                            <button
                                onClick={handleDecline}
                                className="px-6 py-2.5 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-colors focus:ring-2 focus:ring-white/20 outline-none"
                            >
                                Odmietnuť
                            </button>
                            <button
                                onClick={handleAccept}
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-azure-blue to-blue-violet text-white font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all hover:scale-105 active:scale-95 outline-none"
                            >
                                Prijať všetko
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
