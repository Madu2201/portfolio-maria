import { PERSONAL_INFO } from '../constants/portfolio';
import UI_TEXTS from '../constants/ui';

export function Footer() {
    return (
        <footer className="footer-container">
            <p>{UI_TEXTS.footer.builtWith} {PERSONAL_INFO.name}</p>
            <p className="footer-tech">{UI_TEXTS.footer.techStack}</p>
        </footer>
    );
}