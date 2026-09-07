import { motion } from 'framer-motion';
import { Brain, Eye, MessageSquare, Zap } from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: 'Conversational & voice AI',
    description: 'Natural-language and voice workflows that answer, collect, route and hand off information clearly.',
    details: 'Voice interfaces · NLP · workflow design',
  },
  {
    icon: Brain,
    title: 'Applied machine learning',
    description: 'End-to-end ML products shaped around the decision, user and business process they need to support.',
    details: 'Modelling · evaluation · product integration',
  },
  {
    icon: Eye,
    title: 'Computer vision',
    description: 'Image and video systems for recognition, detection and responsive real-time interactions.',
    details: 'OpenCV · PyTorch · real-time inference',
  },
  {
    icon: Zap,
    title: 'AI integration & deployment',
    description: 'APIs and product interfaces that turn model capability into something people can actually use.',
    details: 'FastAPI · React · system integration',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-dark-secondary/55 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16"
        >
          <div>
            <p className="eyebrow mb-6">WHAT I BUILD</p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-tight mb-6">
              Useful AI, connected to the rest of the product.
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-md">
              My work sits across modelling, backend systems and the interface—because the seams between them
              are usually where good prototypes become frustrating products.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
            {services.map(({ icon: Icon, title, description, details }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-dark-secondary p-7 sm:p-8 hover:bg-dark-tertiary/55 transition-colors"
              >
                <Icon size={22} className="text-accent-blue mb-7" />
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{description}</p>
                <p className="text-xs text-slate-500 font-mono">{details}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
