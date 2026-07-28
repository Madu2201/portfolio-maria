import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants/portfolio';
import { fadeInUp, staggerContainer } from '../utils/animations';

export function Experience() {
    return (
        <motion.section
            id="experiencia"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="flex items-center gap-4 mb-12">
                <Briefcase className="text-dracula-green" size={32} />
                <h3 className="text-3xl font-bold">Experiência Profissional</h3>
                <div className="h-[1px] bg-dracula-current flex-grow ml-4"></div>
            </div>

            <div className="space-y-12 border-l-2 border-dracula-current pl-6 ml-4">
                {EXPERIENCES.map((exp, index) => (
                    <motion.div key={index} variants={fadeInUp} className="relative">
                        <span className="absolute -left-[35px] top-1 h-5 w-5 rounded-full bg-dracula-bg border-4 border-dracula-green"></span>
                        <h4 className="text-xl font-bold text-dracula-fg">{exp.role}</h4>
                        <h5 className="text-dracula-cyan font-mono text-sm mb-4">{exp.company} <span className="text-dracula-comment ml-2">| {exp.period}</span></h5>
                        <ul className="list-disc list-inside space-y-2 text-dracula-fg/80 text-sm">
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