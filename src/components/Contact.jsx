import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const emptyForm = { name: '', email: '', subject: '', message: '' };
export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const handleChange = (event) => setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const response = await fetch('https://formspree.io/f/xeoqeqrq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Message could not be sent.');
      setStatus('success');
      setFormData(emptyForm);
    } catch {
      setStatus('error');
    }
  };
  return (
    <section id="contact" className="page-width section-space contact-section">
      <p className="mono section-label">06 — Start a conversation</p>
      <h2 className="editorial-heading">Have something<br /><em>in mind?</em></h2>
      <div className="contact-layout">
        <div>
          <p className="contact-copy">A project, a collaboration, or a problem you haven’t quite figured out yet. I’m listening.</p>
          <a className="contact-email" href="mailto:syxdotpk@gmail.com">syxdotpk@gmail.com <ArrowUpRight size={24} /></a>
          <a className="contact-channel" href="https://wa.me/923412133616" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><span>+92 341 2133616</span></a>
          <div className="social-links"><a href="https://github.com/haris14-dev" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/haris-asif-4b314b375/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} aria-label="Send Haris a message" aria-busy={status === 'submitting'}>
          <div className="form-pair">
            <label className="form-field" htmlFor="contact-name"><span>Your name</span><input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required placeholder="Your name" /></label>
            <label className="form-field" htmlFor="contact-email"><span>Email address</span><input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required placeholder="you@company.com" /></label>
          </div>
          <label className="form-field" htmlFor="contact-subject"><span>What’s it about?</span><input id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="A project, an idea, a collaboration…" /></label>
          <label className="form-field" htmlFor="contact-message"><span>A little context</span><textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required rows={3} placeholder="Tell me what you’re thinking." /></label>
          <button type="submit" className="form-submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : 'Send your message'}<ArrowUpRight size={20} /></button>
          <div className="form-status" role="status" aria-live="polite">{status === 'success' && 'Message sent. Thanks for reaching out.'}{status === 'error' && <>That didn’t go through. Your message is still here. Please try again or <a href="mailto:syxdotpk@gmail.com">email me directly</a>.</>}</div>
        </form>
      </div>
    </section>
  );
}
