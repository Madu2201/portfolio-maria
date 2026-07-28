import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dracula-bg text-dracula-fg selection:bg-dracula-pink selection:text-white">
      <Header />

      <main className="px-6 md:px-12 max-w-6xl mx-auto pt-32 pb-24 space-y-32">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
      </main>

      <Footer />
    </div>
  );
}