import { motion } from 'framer-motion';
import { Mail, Terminal, Briefcase, Code2, Globe2, Send } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, PROJECTS, EXPERIENCES } from './constants/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function App() {
  return (
    <div className="min-h-screen bg-dracula-bg text-dracula-fg selection:bg-dracula-pink selection:text-white">

      {/* HEADER / NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-dracula-bg/80 border-b border-dracula-current px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="font-mono text-dracula-cyan font-bold text-xl">&lt;Maria /&gt;</span>
          <div className="hidden md:flex gap-6 font-mono text-sm">
            <a href="#sobre" className="hover:text-dracula-pink transition-colors">./sobre</a>
            <a href="#projetos" className="hover:text-dracula-purple transition-colors">./projetos</a>
            <a href="#experiencia" className="hover:text-dracula-green transition-colors">./experiência</a>
          </div>
        </div>
      </nav>

      <main className="px-6 md:px-12 max-w-6xl mx-auto pt-32 pb-24 space-y-32">

        {/* HERO SECTION */}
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

        {/* SKILLS SECTION */}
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

        {/* PROJECTS SECTION */}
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
                className="bg-dracula-current/40 border border-dracula-current rounded-xl p-6 hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl hover:shadow-dracula-purple/10"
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

        {/* EXPERIENCE SECTION */}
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
                {/* Timeline dot */}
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

      </main>

      <footer className="border-t border-dracula-current py-8 text-center text-dracula-comment font-mono text-sm">
        <p>Desenvolvido com 💜 por {PERSONAL_INFO.name}</p>
        <p className="mt-2 text-xs">React • TypeScript • Tailwind CSS • Framer Motion</p>
      </footer>
    </div>
  );
}