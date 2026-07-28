import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { SKILLS } from '../constants/portfolio';
import { fadeInUp, staggerContainer } from '../utils/animations';

export function Skills() {
    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
        >
            <div className="flex items-center gap-4 mb-12">
                <Terminal className="text-dracula-pink" size={32} />
                <h3 className="text-3xl font-bold">Tecnologias</h3>
                <div className="h-[1px] bg-dracula-current flex-grow ml-4"></div>
            </div>
            <div className="flex flex-wrap gap-4">
                {SKILLS.map((skill, index) => (
                    <motion.span
                        key={index}
                        variants={fadeInUp}
                        className="font-mono text-sm px-4 py-2 bg-dracula-current border border-dracula-comment/30 rounded-full text-dracula-cyan"
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>
        </motion.section>
    );
}