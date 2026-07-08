import { MapPin, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="bg-blob bg-blob-1"></div>
      <div className="container">
        <h2 className="section-title">Tentang <span className="text-gradient">Saya</span></h2>

        <div className="about-wrapper">

          {/* --- Summary Card --- */}
          <div className="about-summary-card">
            <div className="about-summary-glow"></div>
            {(Array.isArray(personalInfo.summary)
              ? personalInfo.summary
              : [personalInfo.summary]
            ).map((para, i) => (
              <p key={i} className="about-summary-text">{para}</p>
            ))}

            {/* Contact info */}
            <div className="about-contacts">
              <div className="about-contact-item">
                <MapPin size={15} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="about-contact-item">
                <Mail size={15} />
                <span>{personalInfo.email}</span>
              </div>
              <div className="about-contact-item">
                <Phone size={15} />
                <span>{personalInfo.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
