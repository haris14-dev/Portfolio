import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Calendar,
  FileText,
  MessageSquare,
  Phone,
} from 'lucide-react';

const capabilities = [
  { icon: Phone, label: 'Voice AI' },
  { icon: Brain, label: 'Applied ML' },
  { icon: MessageSquare, label: 'NLP systems' },
];

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-20 flex items-center">
      <div className="absolute inset-0 hero-grid pointer-events-none" />
      <div className="absolute -top-48 right-0 w-[34rem] h-[34rem] bg-accent-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[1.08fr_0.92fr] gap-14 lg:gap-20 items-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div>
          <motion.div variants={item} className="inline-flex items-center gap-2 mb-7 eyebrow">
            <span className="status-dot" />
            Haris Asif · AI &amp; ML Engineer
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.045em] leading-[1.02] mb-7"
          >
            I build AI systems that move from{' '}
            <span className="text-gradient">demo to real use.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-slate-300/90 max-w-2xl leading-relaxed mb-9"
          >
            From voice automation and recommendation engines to computer vision and embedded ML,
            I turn ambitious ideas into thoughtful, working products.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 mb-10">
            <a href="#projects" className="button-primary group">
              Explore selected work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="button-secondary">
              Start a conversation
            </a>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            {capabilities.map(({ icon: Icon, label }) => (
              <span key={label} className="capability-chip">
                <Icon size={15} />
                {label}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div variants={item} className="relative lg:pl-4">
          <div className="absolute inset-10 bg-accent-blue/15 blur-3xl rounded-full" />
          <div className="relative surface-card p-5 sm:p-7">
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-1">Currently building</p>
                <h2 className="text-xl font-semibold">SYX AI</h2>
              </div>
              <span className="px-3 py-1.5 rounded-full text-xs text-accent-blue bg-accent-blue/10 border border-accent-blue/20">
                Voice systems
              </span>
            </div>

            <div className="py-7">
              <p className="text-sm text-slate-400 mb-4">A calmer front line for busy service businesses.</p>
              <div className="voice-stage" aria-hidden="true">
                {[18, 30, 46, 24, 58, 38, 66, 42, 24, 52, 34, 18].map((height, index) => (
                  <motion.span
                    key={index}
                    style={{ height }}
                    animate={{ scaleY: [0.55, 1, 0.65] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.07 }}
                  />
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { icon: MessageSquare, label: 'Routine questions' },
                { icon: Calendar, label: 'Appointment requests' },
                { icon: FileText, label: 'Staff summaries' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="mini-card">
                  <Icon size={17} className="text-accent-blue" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500">One venture inside a broader AI portfolio.</p>
              <a href="#venture" className="text-sm text-white hover:text-accent-blue transition-colors whitespace-nowrap">
                View venture →
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
