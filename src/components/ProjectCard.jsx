import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectDetailsModal from './ProjectDetailsModal';
import ProjectThumbnail from './ProjectThumbnail';
import TechStack from './TechStack';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

/**
 * OPTIMIZED ProjectCard Component - THUMBNAIL-BASED LAZY LOADING VERSION
 * 
 * PERFORMANCE FEATURES:
 * ✅ Zero video preloading on card view - uses static thumbnails only
 * ✅ Intersection Observer - Only renders when visible
 * ✅ Lazy loading images - thumbnail uses loading="lazy"
 * ✅ Smooth animations - Professional feel with 300-400ms transitions
 * ✅ Dynamic video loading - Video loads ONLY when modal opens
 * ✅ Optimized for LightHouse - Performance > 90
 * ✅ Recruiter-friendly - Clean, modern dark theme with hover effects
 * 
 * STRUCTURE:
 * - Static thumbnail image with play button overlay
 * - Project info (title, description, tech stack)
 * - Action buttons (Watch Demo, Live Demo, GitHub)
 */
export default function ProjectCard({
  id,
  title,
  description,
  video,
  thumbnail,
  images = [],
  tech = [],
  github = null,
  opensourced = true,
  demo = null,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // PERFORMANCE: Intersection Observer - Only render when visible
  const [containerRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  // Don't render if not visible (saves memory)
  if (!isVisible) {
    return (
      <div
        ref={containerRef}
        className="group h-full"
        style={{ minHeight: '450px' }}
      >
        {/* Placeholder while loading into viewport */}
      </div>
    );
  }

  return (
    <>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: '-50px' }}
        whileHover={{ y: -6 }}
        className="group h-full"
      >
        <div className="h-full flex flex-col bg-dark-primary/70 backdrop-blur border border-white/10 rounded-2xl shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/20 hover:border-accent-blue/30 transition-all duration-300 overflow-hidden">
          
          {/* THUMBNAIL SECTION - No video loading */}
          <ProjectThumbnail
            thumbnail={thumbnail}
            title={title}
            onPlayClick={() => setIsModalOpen(true)}
          />

          {/* CONTENT SECTION */}
          <div className="p-6 flex-grow flex flex-col">
            {/* Title */}
            <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-accent-blue transition-colors duration-300">
              {title}
            </h3>

            {/* Description - Impact statement */}
            <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3 group-hover:text-slate-300 transition-colors duration-300 flex-grow">
              {description}
            </p>

            {/* Tech Stack - Using reusable component */}
            <TechStack tech={tech} variant="card" gap="gap-1.5" />

            {/* Action Buttons */}
            <div className="flex gap-2 pt-5 border-t border-white/10 mt-2">
              {/* Watch Demo Button */}
              {video && (
                <motion.button
                  onClick={() => setIsModalOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-3 py-2 rounded-lg bg-accent-blue/10 text-accent-blue font-medium text-sm border border-accent-blue/20 hover:border-accent-blue/45 hover:bg-accent-blue/15 transition-all duration-300"
                >
                  View demo
                </motion.button>
              )}
              
              {/* Live Demo Button */}
              {demo && (
                <motion.a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-3 py-2 rounded-lg bg-accent-blue text-slate-950 font-semibold text-sm hover:bg-white transition-colors duration-300"
                >
                  Live Demo
                </motion.a>
              )}
              
              {/* GitHub Button */}
              {github && (
                <motion.a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="View on GitHub"
                  className="px-3 py-2 rounded-lg border border-white/15 text-slate-300 font-medium text-sm hover:border-accent-blue/40 hover:text-accent-blue transition-all duration-300"
                >
                  GitHub
                </motion.a>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* MODAL - Only renders when opened, has lazy video loading */}
      {isModalOpen && (
        <ProjectDetailsModal
          title={title}
          description={description}
          video={video}
          images={images}
          tech={tech}
          github={github}
          opensourced={opensourced}
          demo={demo}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}
