import { useState, useEffect, lazy, Suspense } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import CinematicIntro from '../components/CinematicIntro';
import Hero from '../components/Hero';
import Resume from '../components/Resume';
import Projects from '../components/Projects';
import ResearchLab from '../components/ResearchLab';
import Timeline from '../components/Timeline';
import Achievements from '../components/Achievements';
import GithubActivity from '../components/GithubActivity';
import BeyondTheCode from '../components/BeyondTheCode';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const CommandPalette = lazy(() => import('../components/CommandPalette'));
const PortfolioAssistant = lazy(() => import('../components/PortfolioAssistant'));
const Playground = lazy(() => import('../components/Playground'));

export default function Home() {
  const [introDone, setIntroDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <Layout>
      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}
      <Header onOpenCommandPalette={() => setPaletteOpen(true)} />
      <Hero />
      <Resume />
      <Projects />
      <ResearchLab />
      <Timeline />
      <Achievements />
      <GithubActivity />
      <Suspense fallback={null}>
        <Playground />
      </Suspense>
      <BeyondTheCode />
      <Contact />
      <Footer />

      <Suspense fallback={null}>
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
        <PortfolioAssistant open={assistantOpen} onToggle={setAssistantOpen} />
      </Suspense>
    </Layout>
  );
}
