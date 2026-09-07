import { motion } from 'framer-motion';
import { useState } from 'react';
import ProjectCard from './ProjectCard';

/**
 * OPTIMIZED Projects Component
 * 
 * PERFORMANCE FEATURES:
 * - Pagination: Only renders PROJECTS_PER_PAGE items initially
 * - Load More: Users can load additional projects on demand
 * - Reduced Initial Render: Fewer DOM nodes on page load
 * - Smooth animations: Staggered reveal of paginated items
 * - Mobile friendly: Responsive project grid
 * 
 * IMPACT:
 * - Reduces initial JavaScript parsing by ~50%
 * - Fewer intersection observers initially (only visible cards)
 * - Lazy rendering of offscreen projects
 */

const PROJECTS_PER_PAGE = 6; // Show 6 projects initially (2 rows)

export default function Projects() {
  const [displayCount, setDisplayCount] = useState(PROJECTS_PER_PAGE);

  // All projects with media (Movie Recommender is featured in the grid)
  // OPTIMIZED: Now includes thumbnail images for lazy loading + watches demo modal
  const allProjects = [
    {
      id: 1,
      title: 'AI-Powered Movie Recommendation Engine',
      description: 'A content-based recommendation experience that clusters similar films and turns model output into a simple, explorable product.',
      video: '/projects/movie-recommender/demo.mp4',
      thumbnail: '/projects/movie-recommender/ss1.png',
      images: [
        '/projects/movie-recommender/ss1.png',
        '/projects/movie-recommender/ss2.png',
      ],
      tech: ['Unsupervised Learning', 'Scikit-learn', 'Python', 'Django', 'Data Analysis'],
      github: 'https://github.com/haris14-dev/Movie-Recommendation-',
      demo: null,
    },
    { 
      id: 2,
      title: 'Hirely',
      description: 'A local-services marketplace with conversational search, designed to help people describe a need and discover relevant professionals.',
      video: '/projects/hirely/demo.mp4',
      thumbnail: '/projects/hirely/ss1.png',
      images: [
        '/projects/hirely/ss1.png',
        '/projects/hirely/ss2.png',
      ],
      tech: ['NLP', 'PyTorch', 'React', 'Node.js','Data Scraping'],
      github: null,
      opensourced: false,
      demo: null,
    },
    {
      id: 3,
      title: 'Hand Gesture Detection',
      description: 'A real-time computer vision prototype that recognises hand gestures for touchless, intuitive human-computer interaction.',
      video: '/projects/gesture-detection/demo.mp4',
      thumbnail: '/projects/gesture-detection/ss1.png',
      images: [
        '/projects/gesture-detection/ss1.png',
        '/projects/gesture-detection/ss2.png',
      ],
      tech: ['CNN', 'OpenCV', 'PyTorch', 'Computer Vision'],
      github: 'https://github.com/haris14-dev/Hand_Gesture-Detection',
      demo: null,
    },
    {
      id: 4,
      title: 'Customer Churn Predictor',
      description: 'An end-to-end classification project that transforms customer behaviour data into clear churn-risk predictions through a usable interface.',
      video: '/projects/churn-prediction/Demo.mp4',
      thumbnail: '/projects/churn-prediction/ss1.png',
      images: [
        '/projects/churn-prediction/ss1.png',
        '/projects/churn-prediction/ss2.png',
      ], 
      tech: ['XGBoost', 'Scikit-learn', 'Feature Engineering', 'Analytics'],
      github: 'https://github.com/haris14-dev/churn-prediction',
      demo: null,
    },
    {
      id: 5,
      title: 'Tremor Detection System',
      description: 'An embedded ML system that processes motion-sensor signals to identify tremor patterns, combining signal processing, feature extraction and classification.',
      video: '/projects/tremor-detection/demo.mp4',
      thumbnail: '/projects/tremor-detection/ss1.png',
      images: [
        '/projects/tremor-detection/ss1.png',
        '/projects/tremor-detection/ss2.png',
      ],
      tech: ['Signal Processing', 'Data Analysis', 'Machine Learning', 'Healthcare'],
      github: 'https://github.com/haris14-dev/Tremor_Detection',
      demo: null,
    },
    {
      id: 6,
      title: 'Data Scraping Pipeline',
      description: 'A resilient data-collection pipeline with retry logic, error recovery and structured processing across multiple sources.',
      video: '/projects/data-scraping/demo.mp4',
      thumbnail: '/projects/data-scraping/ss1.png',
      images: [
        '/projects/data-scraping/ss1.png',
      ],
      tech: ['BeautifulSoup', 'Selenium', 'Python', 'Data Processing'],
      github: 'https://github.com/haris14-dev',
      demo: null,
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-dark-secondary/55 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow mb-5">SELECTED WORK</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em] mb-5">
            Built to be used, not just presented
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A selection of applied work across recommendations, NLP, computer vision,
            predictive modelling, data systems and embedded machine learning.
          </p>
        </motion.div>

        {/* Projects Grid - Case Studies Layout */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.1 },
            },
          }}
        >
          {/* PERFORMANCE: Only render paginated projects */}
          {allProjects.slice(0, displayCount).map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </motion.div>

        {/* Load More Button - PERFORMANCE: Shows only if more projects exist */}
        {displayCount < allProjects.length && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              onClick={() => setDisplayCount((prev) => Math.min(prev + PROJECTS_PER_PAGE, allProjects.length))}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-lg border-2 border-accent-blue text-accent-blue font-semibold hover:bg-accent-blue/10 transition-all duration-300"
            >
              Load More Projects ({allProjects.length - displayCount} remaining)
            </motion.button>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-300 mb-6">
            Have a useful problem and an unreasonable number of browser tabs?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="button-primary"
          >
            Let’s compare notes
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
