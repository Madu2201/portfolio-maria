import { motion } from 'framer-motion';
import { Mail, Globe2, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { fadeInUp, staggerContainer, btnVariants } from '../utils/animations';

export function Hero() {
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
            </motion.div>

            <motion.div variants={fadeInUp} className="hero-actions">
                <motion.a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="btn-primary"
                    variants={btnVariants}
                    whileHover="hover"
                    whileTap="tap"
                >
                    <Mail size={20} /> {UI_TEXTS.hero.contactButton}
                </motion.a>
                <div className="hero-socials">
                    <a href="#" className="hero-social-link"><Globe2 size={28} /></a>
                    <a href="#" className="hero-social-link"><Send size={28} /></a>
                </div>
            </motion.div>
        </motion.section>
    );
}