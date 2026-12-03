import { principles } from "@/lib/data/site";
import "./story.css";

export function Approach() {
  return (
    <section id="principles" aria-labelledby="approach-heading" className="section approach-section">
      <div className="container">
        <h2 id="approach-heading" className="big reveal reveal-heading">Four habits</h2>
        <div className="approach-layout">
          {principles.map(({ label, body }) => (
            <article key={label} className="principle-item reveal">
              <h3>{label}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
