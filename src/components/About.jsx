import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const principles = [
  ['01', 'Start with the problem', 'The model matters, but the workflow and the person using it matter more.'],
  ['02', 'Build the whole system', 'I enjoy the path from data and APIs to a clear, usable interface.'],
  ['03', 'Prove it in practice', 'A working demonstration beats an impressive paragraph every time.'],
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" ref={ref} className="py-20 md:py-28 bg-dark-primary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start"
        >
          <div>
            <p className="eyebrow mb-6">ABOUT</p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-tight mb-7">
              Engineer by training. Product thinker by habit.
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-5">
              I’m Haris Asif, an AI and machine learning engineer interested in the point where a model
              stops being an experiment and starts becoming useful.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My work spans recommendation systems, computer vision, predictive modelling, embedded ML
              and conversational AI. I care about sound engineering, clear interfaces and whether the final
              system fits the real problem—not just whether the notebook produced a good number.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {principles.map(([number, title, description], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 18 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.12 + index * 0.1 }}
                className="grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_0.75fr_1.25fr] gap-4 sm:gap-6 py-7 items-start"
              >
                <span className="text-sm text-accent-blue font-mono">{number}</span>
                <h3 className="text-base font-semibold sm:pr-3">{title}</h3>
                <p className="col-start-2 sm:col-start-auto text-sm text-slate-400 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
