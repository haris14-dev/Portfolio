import { Plus } from 'lucide-react';
const services = [
  ['Applied machine learning', 'Recommendation engines, predictive models and ML products built around a specific decision or workflow.', 'Modelling / Evaluation / Product integration'],
  ['Computer vision', 'Image and video systems for recognition, detection and real-time human-computer interaction.', 'OpenCV / PyTorch / Real-time inference'],
  ['Conversational & voice AI', 'Voice and natural-language workflows that answer questions, capture requests and hand over useful context.', 'Voice interfaces / NLP / Workflow design'],
  ['AI integration & deployment', 'The APIs, backends and interfaces that connect a model to the rest of a working product.', 'FastAPI / React / System integration'],
];
export default function Services() {
  return (
    <section id="services" className="services-section section-space">
      <div className="page-width services-layout">
        <div><p className="mono section-label">05 — Working together</p><h2 className="editorial-heading">From the idea<br />to <em>the interface.</em></h2></div>
        <div className="service-list">{services.map(([title, description, detail], index) => <details key={title} open={index === 0 ? true : undefined}><summary>{title}<Plus size={22} /></summary><div className="service-content"><p>{description}</p><p className="mono">{detail}</p></div></details>)}</div>
      </div>
    </section>
  );
}
