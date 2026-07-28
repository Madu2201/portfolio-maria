import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { PROJECTS } from '../constants/portfolio';
import { fadeInUp, staggerContainer } from '../utils/animations';

export function Projects() {
    return (
        <motion.section
            id="projetos"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="flex items-center gap-4 mb-12">
                <Code2 className="text-dracula-purple" size={32} />
                <h3 className="text-3xl font-bold">Principais Projetos</h3>
                <div className="h-[1px] bg-dracula-current flex-grow ml-4"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={index}
                        variants={fadeInUp}
                        className="bg-dracula-current/40 border border-dracula-current rounded-xl p-6 hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl hover:shadow-dracula-purple/10 flex flex-col"
                    >
                        <h4 className="text-xl font-bold text-dracula-pink mb-3">{project.title}</h4>
                        <p className="text-dracula-fg/80 text-sm mb-4">{project.description}</p>
                        <p className="text-sm font-semibold text-dracula-comment mb-6">Atuação: <span className="text-dracula-fg/70 font-normal">{project.role}</span></p>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.technologies.map((tech, i) => (
                                <span key={i} className="font-mono text-xs text-dracula-yellow bg-dracula-bg px-2 py-1 rounded">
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