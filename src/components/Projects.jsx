import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import ProjectDetailsModal from './ProjectDetailsModal';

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
const labels = [
  ['Movie recommender', 'Recommendation systems'],
  ['Hirely', 'NLP · Product engineering'],
  ['Gesture detection', 'Computer vision'],
  ['Churn prediction', 'Predictive modelling'],
  ['Tremor detection', 'Embedded machine learning'],
  ['Data pipeline', 'Data engineering'],
];

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const tabs = useRef([]);
  const project = allProjects[selected];
  const closeModal = useCallback(() => setModalOpen(false), []);
  const step = (direction) => setSelected((value) => (value + direction + allProjects.length) % allProjects.length);
  const onTabKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % allProjects.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + allProjects.length) % allProjects.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = allProjects.length - 1;
    if (next !== undefined) { event.preventDefault(); setSelected(next); tabs.current[next]?.focus(); }
  };
  return (
    <section id="projects" className="work-section section-space">
      <div className="page-width">
        <div className="work-heading">
          <div><p className="mono section-label">01 — Selected work</p><h2 className="editorial-heading">Less theory.<br /><em>More “try it”.</em></h2></div>
          <p>Six projects across machine learning, vision and product engineering. Pick one to explore.</p>
        </div>
        <div className="project-explorer">
          <div className="project-index" role="tablist" aria-label="Selected projects" aria-orientation="vertical">
            {labels.map(([title, category], index) => (
              <button key={title} type="button" role="tab" id={'project-tab-' + index} aria-controls={'project-panel-' + index} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} ref={(element) => { tabs.current[index] = element; }} onKeyDown={(event) => onTabKeyDown(event, index)} onClick={() => setSelected(index)} className="project-tab">
                <span className="mono">0{index + 1}</span><span className="project-tab-title">{title}<small>{category}</small></span><ArrowUpRight size={17} />
              </button>
            ))}
          </div>
          <div id={'project-panel-' + selected} role="tabpanel" aria-labelledby={'project-tab-' + selected} tabIndex={0}>
            <motion.div key={project.id} initial={{ opacity: .6, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}>
              <button type="button" className="project-screen" onClick={() => setModalOpen(true)} aria-label={'Open ' + labels[selected][0] + ' demo and screenshots'}>
                <img src={project.thumbnail} alt={project.title + ' interface'} loading="lazy" width="1440" height="900" />
                <span className="project-open"><Play size={14} /> View project</span>
              </button>
              <div className="project-caption">
                <div><p className="mono">{labels[selected][1]}</p><h3>{labels[selected][0]}</h3></div>
                <div className="project-counter"><button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft size={18} /></button><button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next project"><ArrowRight size={18} /></button></div>
              </div>
              <p className="project-description">{project.description}</p>
              <p className="project-tags mono">{project.tech.join(' / ')}</p>
            </motion.div>
          </div>
        </div>
        <div className="work-bottom"><span className="mono">Source code, screen recordings &amp; experiments</span><a href="https://github.com/haris14-dev" target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight size={16} /></a></div>
      </div>
      {modalOpen && <ProjectDetailsModal {...project} onClose={closeModal} />}
    </section>
  );
}
