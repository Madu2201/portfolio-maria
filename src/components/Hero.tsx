import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, ChevronDown } from 'lucide-react';
import { FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { useState } from 'react';
import { PERSONAL_INFO } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { fadeInUp, staggerContainer, btnVariants } from '../utils/animations';

export function Hero() {
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [confirmTarget, setConfirmTarget] = useState<{ type: 'email' | 'linkedin' | 'instagram'; url: string } | null>(null);

    const confirmNavigation = (type: 'email' | 'linkedin' | 'instagram', url: string) => {
        setConfirmTarget({ type, url });
    };

    const handleConfirm = () => {
        if (!confirmTarget) return;

        window.open(confirmTarget.url, '_blank', 'noopener,noreferrer');
        setConfirmTarget(null);
    };

    return (
        <motion.section
            id="sobre"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="hero-section"
        >
            <motion.div variants={fadeInUp}>
                <p className="hero-greeting">{UI_TEXTS.hero.greeting}</p>
                <h1 className="hero-title">{PERSONAL_INFO.name}.</h1>
                <h2 className="hero-subtitle">{PERSONAL_INFO.role}</h2>
                <p className="hero-description">{PERSONAL_INFO.about}</p>
                <div className="hero-location">
                    <MapPin size={16} />
                    <span>{PERSONAL_INFO.location}</span>
                </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="hero-actions">
                <motion.button
                    type="button"
                    className="btn-primary"
                    variants={btnVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => setIsContactOpen((prev) => !prev)}
                >
                    <Mail size={20} /> {UI_TEXTS.hero.contactButton}
                    <ChevronDown size={18} className={`hero-chevron ${isContactOpen ? 'open' : ''}`} />
                </motion.button>

                <div className="hero-socials">
                    <button type="button" onClick={() => confirmNavigation('linkedin', PERSONAL_INFO.linkedin)} className="hero-social-link" aria-label="LinkedIn">
                        <FaLinkedin size={20} />
                    </button>
                    <button type="button" onClick={() => confirmNavigation('instagram', PERSONAL_INFO.instagram)} className="hero-social-link" aria-label="Instagram">
                        <FaInstagram size={20} />
                    </button>
                </div>
            </motion.div>

            <AnimatePresence>
                {isContactOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="hero-contact-panel"
                    >
                        <button type="button" onClick={() => confirmNavigation('email', `mailto:${PERSONAL_INFO.email}`)} className="hero-contact-pill">
                            <Mail size={16} />
                            <span>{PERSONAL_INFO.email}</span>
                        </button>
                        {PERSONAL_INFO.phones.map((phone) => (
                            <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hero-contact-pill">
                                <Phone size={16} />
                                <span>{phone}</span>
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {confirmTarget && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="hero-confirm-overlay"
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            className="hero-confirm-card"
                        >
                            <p className="hero-confirm-title">Deseja abrir esse link?</p>
                            <p className="hero-confirm-text">
                                {confirmTarget.type === 'email'
                                    ? 'Isso abrirá o seu cliente de e-mail.'
                                    : 'Isso abrirá sua página externa em uma nova aba.'}
                            </p>
                            <div className="hero-confirm-actions">
                                <button type="button" className="hero-confirm-btn hero-confirm-btn-secondary" onClick={() => setConfirmTarget(null)}>
                                    Cancelar
                                </button>
                                <button type="button" className="hero-confirm-btn hero-confirm-btn-primary" onClick={handleConfirm}>
                                    Confirmar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}