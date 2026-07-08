import { useRef, useState, useEffect } from 'react';
import './PhotoCard.css';
import heroImg from '../assets/profil.png';

const PhotoCard = () => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    
    const rotateY = (x - 0.5) * 20; // Max rotation 10 deg
    const rotateX = (0.5 - y) * 20;

    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setMousePos({ x: x * 100, y: y * 100 });
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  // Gunakan transisi halus saat mouse masuk atau keluar, tapi responsif saat bergerak
  const transitionStyle = isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out';

  return (
    <div className="photo-card-wrapper animate-float">
      <div 
        ref={cardRef}
        className="photo-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ transform, transition: transitionStyle }}
      >
        <div 
          className="photo-card-glow"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(99, 102, 241, 0.4), transparent 60%)`
          }}
        ></div>
        <div className="photo-card-inner">
          <img src={heroImg} alt="Bagas Wicaksono" className="photo-card-img" />
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
