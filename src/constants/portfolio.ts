import type { Project, Experience } from '../types';

export const PERSONAL_INFO = {
    name: "Maria Eduarda de Almeida",
    role: "Desenvolvedora Front-end & Estudante de ADS",
    about: "Estudante de Análise e Desenvolvimento de Sistemas (ADS), determinada e apaixonada por tecnologia. Possuo boa comunicação, capacidade de organização e facilidade para aprender novas ferramentas. Busco aplicar meus conhecimentos técnicos, contribuir com soluções inovadoras e evoluir como desenvolvedora.",
    email: "dudacsantos450@gmail.com",
    location: "Penha - Rio de Janeiro/RJ",
    phones: ["+55 (21) 98676-9592", "+55 (21) 98893-6456"],
    linkedin: "https://www.linkedin.com/in/maria-eduarda-de-almeida-dos-santos-834930238",
    instagram: "https://www.instagram.com/madu_a_santos",
};

export const SKILLS = [
    "HTML", "CSS", "JavaScript", "TypeScript", "React Native", "PHP", "MySQL", "Expo SDK","React", "Vite", "Tailwind CSS", "Bootstrap", "MySQL", "Git & GitHub", "SCRUM"
];

export const PROJECTS: Project[] = [
    {
        title: "Quase Chef (App Mobile)",
        description: "Aplicativo para gestão inteligente de despensa doméstica, com lista de compras automática e integração com IA (Gemini) para sugestão de receitas baseadas no estoque.",
        role: "Coordenação, estruturação e desenvolvimento Frontend.",
        technologies: ["TypeScript", "React Native", "Expo SDK", "Supabase", "Google Gemini API"]
    },
    {
        title: "ALT365 (Web)",
        description: "Sistema de automação de processos corporativos, substituindo planilhas manuais por um sistema robusto para maior eficiência e redução de erros.",
        role: "Desenvolvimento Frontend e suporte no Backend.",
        technologies: ["HTML", "Tailwind CSS", "PHP (PDO)", "MySQL"]
    },
    {
        title: "GameSuam (Web)",
        description: "Projeto acadêmico de gamificação da pesquisa institucional CPA para a UNISUAM, tornando a experiência interativa.",
        role: "Responsável pelo Frontend, animações e boas práticas.",
        technologies: ["HTML", "Tailwind", "JavaScript", "PHP", "PostgreSQL"]
    }
];

export const EXPERIENCES: Experience[] = [
    {
        role: "Jovem Aprendiz - Auxiliar Administrativo (Setor de TI)",
        company: "Altiplano Engenharia",
        period: "Nov/2024 - Atual",
        description: [
            "Atuação no desenvolvimento do sistema interno ALT365.",
            "Desenvolvimento e estilização do Frontend e arquitetura de pastas.",
            "Suporte na criação e ajuste de telas usando Google Apps Script."
        ]
    },
    {
        role: "Aprendiz Administrativo (Recursos Humanos)",
        company: "Parceria Serviços Temporários Ltda",
        period: "Set/2024 - Nov/2024",
        description: [
            "Triagem, análise de currículos e agendamento de entrevistas.",
            "Atualização de planilhas e gerenciamento de arquivos."
        ]
    }
];