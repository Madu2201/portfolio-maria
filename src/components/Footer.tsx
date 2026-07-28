import { PERSONAL_INFO } from '../constants/portfolio';

export function Footer() {
    return (
        <footer className="border-t border-dracula-current py-8 text-center text-dracula-comment font-mono text-sm">
            <p>Desenvolvido com 💜 por {PERSONAL_INFO.name}</p>
            <p className="mt-2 text-xs">React • TypeScript • Tailwind CSS • Framer Motion</p>
        </footer>
    );
}