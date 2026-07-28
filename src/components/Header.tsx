import { PERSONAL_INFO } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { motion } from 'framer-motion';
import { fadeInLeft } from '../utils/animations';

export function Header() {
    // Pega o primeiro nome (ex: "Maria") para o logo
    const firstName = PERSONAL_INFO.name.split(' ')[0];

    return (
        <motion.nav className="header-nav" initial="hidden" animate="visible" variants={fadeInLeft}>
            <div className="header-container">
                <span className="header-logo">&lt;{firstName} /&gt;</span>
                <div className="header-links">
                    <a href="#sobre" className="header-link-pink">{UI_TEXTS.nav.about}</a>
                    <a href="#tech" className="header-link-cyan">{UI_TEXTS.nav.tech}</a>
                    <a href="#projetos" className="header-link-purple">{UI_TEXTS.nav.projects}</a>
                    <a href="#experiencia" className="header-link-green">{UI_TEXTS.nav.experience}</a>
                </div>
            </div>
        </motion.nav>
    );
}