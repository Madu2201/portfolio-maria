import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { staggerContainer, revealBlur } from '../utils/animations';

export function Experience() {
    return (
        <motion.section
            id="experiencia"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="section-title-container">
                <Briefcase className="text-dracula-green" size={32} />
                <h3 className="section-title">{UI_TEXTS.sections.experience}</h3>
                <div className="section-divider"></div>
            </div>

            <div className="exp-list">
                {EXPERIENCES.map((exp, index) => (
                    <motion.div
                        key={index}
                        variants={revealBlur}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: index * 0.05 }}
                        className="exp-item"
                        whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    >
                        <span className="exp-dot"></span>
                        <h4 className="exp-role">{exp.role}</h4>
                        <h5 className="exp-company">
                            {exp.company} <span className="exp-period">| {exp.period}</span>
                        </h5>
                        <ul className="exp-desc">
                            {exp.description.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}