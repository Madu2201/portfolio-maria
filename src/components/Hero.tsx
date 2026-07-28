import { motion } from 'framer-motion';
import { Mail, Globe2, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/portfolio';
import { fadeInUp, staggerContainer } from '../utils/animations';

export function Hero() {
    return (
        <motion.section
            id="sobre"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="min-h-[70vh] flex flex-col justify-center"
        >
            <motion.div variants={fadeInUp}>
                <p className="font-mono text-dracula-green mb-4">Olá, mundo! Eu sou a</p>
                <h1 className="text-5xl md:text-7xl font-bold mb-4 text-dracula-fg">
                    {PERSONAL_INFO.name}.
                </h1>
                <h2 className="text-3xl md:text-5xl font-bold text-dracula-comment mb-8">
                    {PERSONAL_INFO.role}
                </h2>
                <p className="max-w-2xl text-lg text-dracula-fg/80 leading-relaxed mb-10">
                    {PERSONAL_INFO.about}
                </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex gap-4">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-2 bg-dracula-purple hover:bg-dracula-purple/80 text-dracula-bg font-bold px-6 py-3 rounded-lg transition-transform hover:scale-105">
                    <Mail size={20} /> Entrar em contato
                </a>
                <div className="flex gap-4 items-center ml-4">
                    <a href="#" className="text-dracula-comment hover:text-dracula-cyan transition-colors"><Globe2 size={28} /></a>
                    <a href="#" className="text-dracula-comment hover:text-dracula-cyan transition-colors"><Send size={28} /></a>
                </div>
            </motion.div>
        </motion.section>
    );
}