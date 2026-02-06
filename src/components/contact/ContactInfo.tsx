import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

interface ContactInfoItemProps {
    icon: React.ElementType;
    title: string;
    children: React.ReactNode;
    delay?: number;
}

const ContactInfoItem: React.FC<ContactInfoItemProps> = ({ icon: Icon, title, children, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="flex gap-4"
        >
            <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-azure-blue to-blue-violet flex items-center justify-center">
                    <Icon size={24} className="text-white" />
                </div>
            </div>
            <div>
                <h3 className="font-black text-lg tracking-tight mb-2">{title}</h3>
                <div className="text-neutral-600">{children}</div>
            </div>
        </motion.div>
    );
};

export const ContactInfo: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Address */}
            <ContactInfoItem icon={MapPin} title="Adresa" delay={0.1}>
                <p>Dizajn a Tlač s.r.o.</p>
                <p>Hlavná 123</p>
                <p>010 01 Žilina</p>
                <p>Slovensko</p>
            </ContactInfoItem>

            {/* Phone */}
            <ContactInfoItem icon={Phone} title="Telefón" delay={0.2}>
                <a
                    href="tel:+421123456789"
                    className="hover:text-azure-blue transition-colors font-semibold"
                >
                    +421 123 456 789
                </a>
            </ContactInfoItem>

            {/* Email */}
            <ContactInfoItem icon={Mail} title="Email" delay={0.3}>
                <a
                    href="mailto:info@dizajnatlac.sk"
                    className="hover:text-azure-blue transition-colors font-semibold"
                >
                    info@dizajnatlac.sk
                </a>
            </ContactInfoItem>

            {/* Business Hours */}
            <ContactInfoItem icon={Clock} title="Otváracie hodiny" delay={0.4}>
                <div className="space-y-1">
                    <p><span className="font-semibold">Pondelok - Piatok:</span> 8:00 - 17:00</p>
                    <p><span className="font-semibold">Sobota:</span> 9:00 - 13:00</p>
                    <p><span className="font-semibold">Nedeľa:</span> Zatvorené</p>
                </div>
            </ContactInfoItem>

            {/* Social Media */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="pt-6 border-t-2 border-neutral-200"
            >
                <h3 className="font-black text-lg tracking-tight mb-4">Sledujte nás</h3>
                <div className="flex gap-4">
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-neutral-100 hover:bg-gradient-to-br hover:from-azure-blue hover:to-blue-violet flex items-center justify-center transition-all group"
                    >
                        <Facebook size={20} className="text-neutral-700 group-hover:text-white transition-colors" />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-neutral-100 hover:bg-gradient-to-br hover:from-neon-pink hover:to-pink-600 flex items-center justify-center transition-all group"
                    >
                        <Instagram size={20} className="text-neutral-700 group-hover:text-white transition-colors" />
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-neutral-100 hover:bg-gradient-to-br hover:from-azure-blue hover:to-blue-600 flex items-center justify-center transition-all group"
                    >
                        <Linkedin size={20} className="text-neutral-700 group-hover:text-white transition-colors" />
                    </a>
                </div>
            </motion.div>
        </div>
    );
};
