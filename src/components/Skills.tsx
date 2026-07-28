import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { SKILLS } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { staggerContainer, badgeVariants } from '../utils/animations';

export function Skills() {
    return (
        <motion.section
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
                    <motion.span key={index} variants={badgeVariants} className="badge-skill" whileHover="hover" whileTap="tap">
                        {skill}
                    </motion.span>
                ))}
            </div>
        </motion.section>
    );
}