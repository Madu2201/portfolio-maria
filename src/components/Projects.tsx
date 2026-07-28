import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { PROJECTS } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';
import { staggerContainer, revealBlur } from '../utils/animations';

export function Projects() {
    return (
        <motion.section
            id="projetos"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="section-title-container">
                <Code2 className="text-dracula-purple" size={32} />
                <h3 className="section-title">{UI_TEXTS.sections.projects}</h3>
                <div className="section-divider"></div>
            </div>

            <div className="projects-grid">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={index}
                        variants={revealBlur}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ delay: index * 0.06 }}
                        className="card-project"
                        whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2 } }}
                        whileTap={{ scale: 0.985 }}
                    >
                        <h4 className="card-title">{project.title}</h4>
                        <p className="card-desc">{project.description}</p>
                        <p className="card-role-container">
                            Atuação: <span className="card-role">{project.role}</span>
                        </p>

                        <div className="card-tech-container">
                            {project.technologies.map((tech, i) => (
                                <span key={i} className="badge-tech">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}