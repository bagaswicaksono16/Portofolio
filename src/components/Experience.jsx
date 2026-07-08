import { Briefcase, Clock } from 'lucide-react';
import { experiences } from '../data';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Pengalaman <span className="text-gradient">Organisasi</span></h2>

        <div className="exp-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="exp-item">
              <div className="exp-dot">
                <Briefcase size={16} />
              </div>

              <div className="exp-card">
                <div className="exp-card-header">
                  <h3 className="exp-role">{exp.role}</h3>
                  <span className="exp-period-badge">
                    <Clock size={12} />
                    {exp.period}
                  </span>
                </div>

                <p className="exp-org">{exp.organization}</p>
                <div className="exp-divider"></div>
                <ul className="exp-list">
                  {(Array.isArray(exp.description) ? exp.description : [exp.description]).map((point, i) => (
                    <li key={i} className="exp-list-item">{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
