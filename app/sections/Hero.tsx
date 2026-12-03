import { projects } from "@/lib/data/projects";
import { site } from "@/lib/data/site";
import "./hero.css";

export function Hero() {
  const liveProjects = projects.filter((project) => project.featured && project.liveUrl);

  return (
    <section id="top" className="hero reference-hero" aria-labelledby="hero-heading">
      <div className="container">
        <h1 id="hero-heading" className="hero-wordmark">{site.alias}</h1>
        <div className="hero-grid">
          <div className="hero-copy">
            <h2 className="hero-pitch">{site.name} builds backend systems and runs the servers they live on.</h2>
            <p className="hero-intro">Deployment platforms, mail infrastructure, media APIs, and Telegram tools. Mostly TypeScript and Python, with Zig and C++ when I want to see the layer underneath.</p>
            <div className="hero-actions reference-buttons">
              <a href="#work-heading" className="reference-button reference-button--filled">See what I run</a>
              <a href={`https://github.com/${site.handle}`} target="_blank" rel="noreferrer noopener" className="reference-button">GitHub</a>
            </div>
          </div>
          <aside className="live-panel" aria-label="Services running right now">
            <h3>Running right now</h3>
            <ul>
              {liveProjects.map((project) => (
                <li key={project.slug}>
                  <span className="live-square" aria-hidden="true" />
                  <b>{project.name}</b>
                  <a href={project.liveUrl!} target="_blank" rel="noreferrer noopener">
                    {project.liveUrl!.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
