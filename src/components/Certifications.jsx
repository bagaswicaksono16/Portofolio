import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { certifications } from '../data';
import './Certifications.css';

const Certifications = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.clientWidth / 3;
      const newIndex = Math.round(scrollPosition / cardWidth);
      setActiveIndex(newIndex);
    }
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Lisensi & <span className="text-gradient">Sertifikasi</span></h2>
        
        <div className="carousel-wrapper">
          <button className="carousel-nav prev" onClick={() => scroll('left')} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>
          
          <div className="cert-grid" ref={scrollRef} onScroll={handleScroll}>
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-image-wrapper">
                  {cert.image && (
                    <img src={cert.image} alt={`Sertifikat ${cert.title}`} className="cert-image" />
                  )}
                  <div className="cert-tag">{cert.issuer}</div>
                </div>
                
                <div className="cert-body">
                  <h3 className="cert-title line-clamp-2">{cert.title}</h3>
                  <p className="cert-desc line-clamp-3">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-nav next" onClick={() => scroll('right')} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {certifications.map((_, idx) => (
            // Kita tampilkan beberapa dot saja agar tidak terlalu banyak jika sertifikat banyak
            idx % Math.max(1, Math.floor(certifications.length / 3)) === 0 && (
              <div key={idx} className={`dot ${activeIndex >= idx && activeIndex < idx + 3 ? 'active' : ''}`} />
            )
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
