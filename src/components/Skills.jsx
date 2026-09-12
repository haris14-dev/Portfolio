const skills = [
  ['Machine learning', 'Deep learning / Recommendation systems / Model evaluation / Model optimisation'],
  ['Conversational AI', 'Voice AI / NLP / Conversation design / Call routing / API integration'],
  ['Computer vision', 'CNNs / Object detection / Image classification / Gesture recognition / Video analysis'],
  ['Data & signals', 'Data analysis / Signal processing / Feature engineering / Vector search / Data pipelines'],
  ['Product engineering', 'Python / FastAPI / React / REST APIs / Git & GitHub'],
  ['Frameworks', 'PyTorch / TensorFlow / Scikit-learn / OpenCV / FAISS'],
];
export default function Skills() {
  return (
    <section id="skills" className="page-width section-space">
      <div className="expertise-head"><p className="mono section-label">04 — The toolkit</p><h2 className="editorial-heading">Under <em>the hood.</em></h2></div>
      <div className="skill-table">{skills.map(([title, detail], index) => <div className="skill-row" key={title}><span className="mono">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></div>)}</div>
    </section>
  );
}
