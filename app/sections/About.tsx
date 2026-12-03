import { about, stack } from "@/lib/data/site";
import "./story.css";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section about-section">
      <div className="container desk-grid">
        <div className="desk-intro">
          <h2 id="about-heading" className="reveal reveal-heading">On my desk</h2>
          {about.map((paragraph) => <p key={paragraph.slice(0, 24)} className="reveal">{paragraph}</p>)}
        </div>
        <dl className="desk-table">
          {stack.map(({ label, items }) => (
            <div key={label} className="reveal">
              <dt>{label}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
