import { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';

export default function ProjectDetailsModal({ title, description, video, images = [], tech = [], github, demo, opensourced = true, onClose }) {
  const dialog = useRef(null);
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    if (!element.open) element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);
  const stepImage = (direction) => setImageIndex((index) => (index + direction + images.length) % images.length);
  const backdropClick = (event) => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
  };
  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={backdropClick}>
      <div className="dialog-top"><span className="mono">Project notes / Demo</span><button type="button" onClick={onClose} autoFocus aria-label="Close project">Close <X size={20} /></button></div>
      <div className="dialog-body">
        {video && <video className="project-video" controls playsInline preload="metadata" poster={images[0]}><source src={video} type="video/mp4" />Your browser cannot play this video. <a href={video}>Download the demo</a>.</video>}
        <h2 id="project-dialog-title">{title}</h2>
        <p className="dialog-description">{description}</p>
        <p className="project-tags mono">{tech.join(' / ')}</p>
        <div className="dialog-links">
          {github && <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={17} /></a>}
          {demo && <a className="text-link" href={demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={17} /></a>}
          {!opensourced && <span>Private source code · Demo available above</span>}
        </div>
        {images.length > 0 && <div className="dialog-gallery">
          <div className="gallery-nav"><span className="mono">Screenshots / {imageIndex + 1} of {images.length}</span>{images.length > 1 && <><button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => stepImage(-1)}><ArrowLeft size={18} /></button><button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => stepImage(1)}><ArrowRight size={18} /></button></>}</div>
          <img src={images[imageIndex]} alt={title + ' screenshot ' + (imageIndex + 1)} loading="lazy" />
        </div>}
      </div>
    </dialog>
  );
}
