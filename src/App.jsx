import './styles/global.css';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Venture from './components/Venture';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio">
        <a className="skip-link" href="#projects">Skip to selected work</a>
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <About />
          <Venture />
          <Skills />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
