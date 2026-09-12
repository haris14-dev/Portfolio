import { ArrowUpRight } from 'lucide-react';

const workflow = [
  ['Pick up', 'Inbound, overflow and after-hours calls.'],
  ['Understand', 'Answers and routing rules shaped around the business.'],
  ['Capture', 'Caller details and appointment requests.'],
  ['Hand over', 'Transcripts and clear summaries for the team.'],
];
export default function Venture() {
  return (
    <section id="venture" className="page-width venture-section" aria-labelledby="venture-title">
      <div><p className="mono section-label">03 — Currently building</p><h2 id="venture-title" className="venture-title">SYX AI<span>.</span></h2><p className="venture-summary">Voice receptionists for businesses with more calls than spare hands. Built around their answers, their workflows and their team.</p><p className="venture-summary">One of the ways I’m putting conversational AI to work.</p><a className="text-link" href="mailto:syxdotpk@gmail.com?subject=SYX%20AI%20voice%20receptionist%20demo">Ask me for a demo <ArrowUpRight size={17} /></a></div>
      <ol className="venture-workflow">{workflow.map(([title, description], index) => <li key={title}><span className="mono">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
    </section>
  );
}
