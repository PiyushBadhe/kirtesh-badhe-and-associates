import About from './components/About';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Firm from './components/Firm';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import PracticeStrip from './components/PracticeStrip';
import Services from './components/Services';
import Team from './components/Team';
import { useScrollProgress } from './hooks/useScrollProgress';
import { FOCUS } from './lib/ui';

export default function App() {
  const barRef = useScrollProgress<HTMLDivElement>();
  return (
    <>
      <a
        href="#main"
        className={`${FOCUS} absolute -top-20 left-4 z-50 bg-brand-forest px-4 py-3 text-brand-mist transition-all focus:top-4`}
      >
        Skip to content
      </a>
      <div ref={barRef} className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-brand-gold" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <PracticeStrip />
        <About />
        <Services />
        <Team />
        <Firm />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
