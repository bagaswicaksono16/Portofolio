import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { championships } from '../data';
import './Certifications.css'; // Menggunakan style yang sama dengan sertifikasi agar seragam

const Championships = () => {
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
    <section id="championships" className="section">
      <div className="container">
        <h2 className="section-title">Sertifikat <span className="text-gradient">Kejuaraan</span></h2>
        
        <div className="carousel-wrapper">
          <button className="carousel-nav prev" onClick={() => scroll('left')} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>
          
          <div className="cert-grid" ref={scrollRef} onScroll={handleScroll}>
            {championships.map((champ, index) => (
              <div key={index} className="cert-card">
                <div className="cert-image-wrapper">
                  {champ.image && (
                    <img src={champ.image} alt={`Kejuaraan ${champ.title}`} className="cert-image" />
                  )}
                  <div className="cert-tag">{champ.issuer}</div>
                </div>
                
                <div className="cert-body">
                  <h3 className="cert-title line-clamp-2">{champ.title}</h3>
                  <p className="cert-desc line-clamp-3">{champ.description}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-nav next" onClick={() => scroll('right')} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Championships;
