import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, FileText, MessageSquare, PhoneCall } from 'lucide-react';

const workflow = [
  {
    icon: PhoneCall,
    title: 'Answers the call',
    description: 'Supports inbound, overflow and after-hours call handling.',
  },
  {
    icon: MessageSquare,
    title: 'Follows the business',
    description: 'Uses approved answers, scripts and routing rules.',
  },
  {
    icon: Calendar,
    title: 'Captures intent',
    description: 'Collects caller details and appointment requests.',
  },
  {
    icon: FileText,
    title: 'Hands off clearly',
    description: 'Provides recordings, transcripts and structured summaries.',
  },
];

export default function Venture() {
  return (
    <section id="venture" className="py-20 md:py-28 bg-dark-primary relative overflow-hidden">
      <div className="absolute -left-44 top-1/3 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="surface-card overflow-hidden"
        >
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            <div className="p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
              <p className="eyebrow mb-6">CURRENT VENTURE</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] mb-5">
                Building SYX AI
              </h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                SYX AI explores how voice systems can help service businesses respond when their team is busy,
                unavailable or handling the person already in front of them.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                It is designed to support existing staff—not replace them—and to operate within the answers,
                workflows and routing rules defined by each business.
              </p>
              <a
                href="mailto:syxdotpk@gmail.com?subject=SYX%20AI%20voice%20receptionist%20demo"
                className="inline-flex items-center gap-2 text-white font-medium hover:text-accent-blue transition-colors group"
              >
                Request a short demo
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="p-7 sm:p-10 lg:p-12 bg-white/[0.015]">
              <div className="grid sm:grid-cols-2 gap-4">
                {workflow.map(({ icon: Icon, title, description }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="venture-step"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mb-5">
                      <Icon size={19} className="text-accent-blue" />
                    </div>
                    <h3 className="text-base font-semibold mb-2">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
