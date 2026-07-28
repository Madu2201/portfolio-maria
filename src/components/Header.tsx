export function Header() {
    return (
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
    );
}