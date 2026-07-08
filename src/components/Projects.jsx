import { ExternalLink } from 'lucide-react';
import { projects } from '../data';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Proyek <span className="text-gradient">Unggulan</span></h2>

        <div className="proj-grid">
          {projects.map((project, index) => (
            <div key={index} className="proj-card">
              <div className="proj-image-wrapper">
                {project.image && (
                  <img
                    src={project.image}
                    alt={`Proyek ${project.title}`}
                    className="proj-image"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>

              <div className="proj-body">
                <h3 className="proj-title">{project.title}</h3>
                <p className="proj-desc">{project.description}</p>
                <div className="proj-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="proj-tag">{tag}</span>
                  ))}
                </div>
                <a href={project.link} className="proj-link" target="_blank" rel="noopener noreferrer">
                  Lihat Detail <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
