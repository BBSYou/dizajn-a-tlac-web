import React from 'react';
import { Link } from 'react-router-dom';
import { LogoWhite } from '../ui/LogoWhite';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-neutral-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <LogoWhite />
                        <p className="text-neutral-400 max-w-xs">
                            Kreatívne štúdio pre moderný dizajn a kvalitnú tlač. Vaše nápady meníme na realitu.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 hover:bg-neon-pink rounded-full transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 bg-white/5 hover:bg-neon-pink rounded-full transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Služby */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 tracking-tight">Služby</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li><Link to="/sluzby#dizajn" className="hover:text-azure-blue transition-colors">Grafický Dizajn</Link></li>
                            <li><Link to="/sluzby#tlac" className="hover:text-azure-blue transition-colors">Tlač a Výroba</Link></li>
                            <li><Link to="/sluzby#marketing" className="hover:text-azure-blue transition-colors">Marketing</Link></li>
                            <li><Link to="/sluzby#3d" className="hover:text-azure-blue transition-colors">3D Modelovanie</Link></li>
                        </ul>
                    </div>

                    {/* Obchod & Info */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 tracking-tight">Obchod</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li><Link to="/obchod/nalepky" className="hover:text-azure-blue transition-colors">Nálepky</Link></li>
                            <li><Link to="/obchod/textil" className="hover:text-azure-blue transition-colors">Potlač Textilu</Link></li>
                            <li><Link to="/obchod/reklamne-predmety" className="hover:text-azure-blue transition-colors">Reklamné predmety</Link></li>
                        </ul>
                    </div>

                    {/* Kontakt */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 tracking-tight">Kontakt</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-neon-pink" />
                                <a href="tel:0948963777" className="hover:text-white transition-colors">0948 963 777</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-neon-pink" />
                                <a href="mailto:grafik@dizajnatlac.sk" className="hover:text-white transition-colors">grafik@dizajnatlac.sk</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={18} className="text-neon-pink" />
                                <span>Slovensko</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500 text-sm">
                    <p>© {new Date().getFullYear()} dizajn a tlač. Všetky práva vyhradené.</p>
                    <div className="flex gap-6">
                        <Link to="/obchodne-podmienky" className="hover:text-white transition-colors">Obchodné podmienky</Link>
                        <Link to="/ochrana-sukromia" className="hover:text-white transition-colors">Ochrana súkromia</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
