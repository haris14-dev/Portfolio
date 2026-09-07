import { ArrowUp } from 'lucide-react';
export default function Footer() {
  return <footer className="site-footer"><div className="page-width footer-inner"><a className="wordmark" href="#home" aria-label="Haris Asif, home">ha<span>/</span></a><p className="mono">© {new Date().getFullYear()} Haris Asif · AI &amp; machine learning</p><a href="#home">Back to top <ArrowUp size={16} /></a></div></footer>;
}
