import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, ChevronDown, Download } from 'lucide-react';
import { FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { useState } from 'react';
import { PERSONAL_INFO } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { fadeInUp, staggerContainer, btnVariants } from '../utils/animations';

export function Hero() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    const handleExternalNavigation = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <motion.section
            id="sobre"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="hero-section"
        >
            <motion.div
                initial={{ opacity: 0, y: 24, filter: 'blur(18px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="hero-shell"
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
                    <div className="hero-primary-actions">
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

                        <motion.a
                            href="/curriculo-maria-eduarda.pdf" // Caminho relativo para a pasta public
                            download="Curriculo_Maria_Eduarda_de_Almeida.pdf" // Nome com o qual o arquivo será salvo
                            className="hero-download-link"
                            variants={btnVariants}
                            whileHover="hover"
                            whileTap="tap"
                        >
                            <Download size={20} />
                            {UI_TEXTS.hero.downloadButton}
                        </motion.a>
                    </div>

                    <div className="hero-socials">
                        <button type="button" onClick={() => handleExternalNavigation(PERSONAL_INFO.linkedin)} className="hero-social-link" aria-label="LinkedIn">
                            <FaLinkedin size={20} />
                        </button>
                        <button type="button" onClick={() => handleExternalNavigation(PERSONAL_INFO.instagram)} className="hero-social-link" aria-label="Instagram">
                            <FaInstagram size={20} />
                        </button>
                    </div>
                </motion.div>

                <AnimatePresence>
                    {isContactOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -8, filter: 'blur(8px)' }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="hero-contact-panel"
                        >
                            <a href={`mailto:${PERSONAL_INFO.email}`} className="hero-contact-pill">
                                <Mail size={16} />
                                <span>{PERSONAL_INFO.email}</span>
                            </a>
                            {PERSONAL_INFO.phones.map((phone) => (
                                <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hero-contact-pill">
                                    <Phone size={16} />
                                    <span>{phone}</span>
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.div>
        </motion.section>
    );
}