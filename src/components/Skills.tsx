import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { SKILLS } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { staggerContainer, techReveal } from '../utils/animations';

export function Skills() {
    return (
        <motion.section
            id="tech"
            className="skills-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="section-title-container">
                <Terminal className="text-dracula-pink" size={32} />
                <h3 className="section-title">{UI_TEXTS.sections.tech}</h3>
                <div className="section-divider"></div>
            </div>

            <div className="skills-grid">
                {SKILLS.map((skill, index) => (
                    <motion.span
                        key={index}
                        variants={techReveal}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ delay: index * 0.05 }}
                        className="badge-skill"
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>
        </motion.section>
    );
}