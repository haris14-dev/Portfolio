import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero page-width">
      <div className="hero-kicker mono"><span>Independent portfolio</span><span>AI &amp; machine learning engineer</span></div>
      <h1 className="hero-name">HARIS ASIF<span className="name-period">.</span></h1>
      <div className="hero-bottom">
        <div className="hero-intro">
          <p className="mono section-label">A little curiosity.<br />A lot of working code.</p>
          <h2>Making sense<br />of <em>the complex.</em></h2>
          <p>I build with machine learning, computer vision and conversational AI. The interesting part? Making it useful outside the notebook.</p>
          <a href="#projects" className="text-link">Explore my work <ArrowDown size={18} /></a>
        </div>
        <a href="#projects" className="hero-project" aria-label="Explore the movie recommendation project">
          <div className="hero-project-top mono"><span>From the project archive</span><ArrowUpRight size={20} /></div>
          <div className="hero-image-frame"><img src="/projects/movie-recommender/ss1.png" alt="Movie recommendation engine interface" width="1440" height="900" loading="eager" /></div>
          <div className="hero-project-caption"><span>Finding your next favourite film.</span><span className="mono">01 / 06</span></div>
        </a>
      </div>
      <div className="hero-foot mono"><span>Models. Interfaces. Everything in between.</span><a href="#venture">Currently building SYX AI <ArrowUpRight size={14} /></a></div>
    </section>
  );
}
