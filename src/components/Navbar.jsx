import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [['Work', '#projects'], ['About', '#about'], ['Expertise', '#skills'], ['SYX AI', '#venture']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const escape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  return (
    <header className="site-header">
      <nav className="page-width nav-bar" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Haris Asif, home">ha<span>/</span></a>
        <div className="desktop-nav">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
        <a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={17} /></a>
        <button type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </nav>
      {open && <nav id="mobile-nav" className="mobile-nav page-width" aria-label="Mobile navigation">{[...links, ['Contact', '#contact']].map(([label, href], index) => <a key={href} href={href} onClick={() => setOpen(false)}><span className="mono">0{index + 1}</span>{label}<ArrowUpRight size={20} /></a>)}</nav>}
    </header>
  );
}
