import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const skillCategories = [
    {
      category: 'Machine Learning & AI',
      skills: ['Machine Learning', 'Deep Learning', 'Recommendation Systems', 'Model Evaluation', 'Model Optimization'],
      icon: null,
    },
    {
      category: 'Conversational AI',
      skills: ['Voice AI', 'Natural Language Processing', 'Conversation Design', 'Call Routing', 'API Integration'],
      icon: null,
    },
    {
      category: 'Computer Vision',
      skills: ['CNNs', 'Object Detection', 'Image Classification', 'Gesture Recognition', 'Video Analysis'],
      icon: null,
    },
    {
      category: 'Data & Signals',
      skills: ['Data Analysis', 'Signal Processing', 'Feature Engineering', 'Vector Search', 'Data Pipelines'],
      icon: null,
    },
    {
      category: 'Product Engineering',
      skills: ['Python', 'FastAPI', 'React', 'REST APIs', 'Git & GitHub'],
      icon: null,
    },
    {
      category: 'Frameworks & Deployment',
      skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'FAISS'],
      icon: null,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 md:py-28 bg-dark-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow mb-5">CAPABILITIES</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em] mb-5">
            A practical AI toolkit
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Broad enough to build the full product, focused enough to know where the difficult parts live.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{ y: -4 }}
              onMouseEnter={() => setHoveredCategory(idx)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="relative p-7 rounded-2xl bg-dark-secondary/70 border border-white/10 hover:border-accent-blue/30 transition-all duration-300 group"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 rounded-2xl bg-accent-blue/[0.025] opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-white mb-5">{category.category}</h3>

                {/* Skills */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skillIdx}
                      initial={{ width: '0%' }}
                      whileInView={{
                        width: hoveredCategory === idx ? '100%' : '80%',
                      }}
                      transition={{ duration: 0.3 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/80 flex-shrink-0" />
                      <span className="text-slate-400 text-sm">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
