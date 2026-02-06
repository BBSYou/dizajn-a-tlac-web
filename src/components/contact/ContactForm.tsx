import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

interface FormData {
    name: string;
    email: string;
    phone: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Meno je povinné';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email je povinný';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Neplatný email';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Správa je povinná';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        // Simulate form submission (replace with actual API call later)
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');

            // Reset form after 3 seconds
            setTimeout(() => {
                setFormData({ name: '', email: '', phone: '', message: '' });
                setSubmitStatus('idle');
            }, 3000);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error for this field
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
                <label htmlFor="name" className="block text-sm font-bold text-neutral-700 mb-2">
                    Meno *
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 ${errors.name ? 'border-red-500' : 'border-neutral-200'
                        } focus:border-azure-blue focus:outline-none transition-colors`}
                    placeholder="Vaše meno"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
            </div>

            {/* Email Field */}
            <div>
                <label htmlFor="email" className="block text-sm font-bold text-neutral-700 mb-2">
                    Email *
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 ${errors.email ? 'border-red-500' : 'border-neutral-200'
                        } focus:border-azure-blue focus:outline-none transition-colors`}
                    placeholder="vas@email.com"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
            </div>

            {/* Phone Field */}
            <div>
                <label htmlFor="phone" className="block text-sm font-bold text-neutral-700 mb-2">
                    Telefón
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-neutral-200 focus:border-azure-blue focus:outline-none transition-colors"
                    placeholder="+421 XXX XXX XXX"
                />
            </div>

            {/* Message Field */}
            <div>
                <label htmlFor="message" className="block text-sm font-bold text-neutral-700 mb-2">
                    Správa *
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full px-4 py-3 border-2 ${errors.message ? 'border-red-500' : 'border-neutral-200'
                        } focus:border-azure-blue focus:outline-none transition-colors resize-none`}
                    placeholder="Napíšte nám svoju správu..."
                />
                {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
            </div>

            {/* Submit Button */}
            <motion.button
                type="submit"
                disabled={isSubmitting || submitStatus === 'success'}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-4 px-8 font-bold text-white flex items-center justify-center gap-3 transition-all ${submitStatus === 'success'
                    ? 'bg-green-600'
                    : 'bg-gradient-to-r from-azure-blue to-blue-violet hover:shadow-lg'
                    } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
                {submitStatus === 'success' ? (
                    <>
                        <CheckCircle2 size={20} />
                        <span>Správa odoslaná!</span>
                    </>
                ) : isSubmitting ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Odosielam...</span>
                    </>
                ) : (
                    <>
                        <Send size={20} />
                        <span>Odoslať správu</span>
                    </>
                )}
            </motion.button>

            {/* Success Message */}
            {submitStatus === 'success' && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border-2 border-green-500 p-4 flex items-start gap-3"
                >
                    <CheckCircle2 size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold text-green-900">Ďakujeme za vašu správu!</p>
                        <p className="text-sm text-green-700">Ozveme sa vám čo najskôr.</p>
                    </div>
                </motion.div>
            )}
        </form>
    );
};
