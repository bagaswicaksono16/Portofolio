import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education } from '../data';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="bg-blob bg-blob-2"></div>
      <div className="container">
        <h2 className="section-title">Riwayat <span className="text-gradient">Pendidikan</span></h2>

        <div className="edu-timeline">
          {/* Vertical line */}
          <div className="edu-timeline-line"></div>

          {education.map((edu, index) => (
            <div key={index} className={`edu-timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              {/* Dot on the line */}
              <div className="edu-timeline-dot">
                <GraduationCap size={16} />
              </div>

              {/* Card */}
              <div className="edu-timeline-card">
                <div className="edu-timeline-card-header">
                  <div className="edu-timeline-icon">
                    <GraduationCap size={22} />
                  </div>
                  <span className="edu-period-badge">
                    <Calendar size={12} />
                    {edu.period}
                  </span>
                </div>
                <h3 className="edu-institution">{edu.institution}</h3>
                <p className="edu-degree">{edu.degree}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
