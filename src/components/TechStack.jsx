import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue
} from 'framer-motion';
import './TechStack.css';

// SVG Logos for Technologies
// SVG Logos for Technologies (Official Devicon & High-Quality Vector Icons)
const techLogos = {
  react: (
    <svg viewBox="-11.5 -10.23 23 20.47" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" fill="#f7df1e" rx="4" />
      <path d="M19.5 18c-.83 0-1.5-.42-1.89-1.06-.2-.33-.31-.73-.31-1.19h2c0 .45.31.75.7.75.39 0 .7-.3.7-.75v-5.25h2v5.25c0 1.52-1.18 2.25-2.5 2.25zM12.55 18c-1.32 0-2.55-.73-2.55-2.25h2c0 .45.31.75.7.75.39 0 .7-.3.7-.75 0-.4-.2-.55-.65-.75l-.9-.4c-1.05-.45-1.7-1.15-1.7-2.35 0-1.52 1.18-2.25 2.5-2.25.95 0 1.8.42 2.22 1.06.2.33.28.73.28 1.19h-2c0-.45-.31-.75-.7-.75-.39 0-.7.3-.7.75 0 .38.16.53.62.73l.9.4c1.08.45 1.73 1.12 1.73 2.37 0 1.52-1.18 2.25-2.5 2.25z" fill="#000000" />
    </svg>
  ),
  html5: (
    <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path fill="#E34F26" d="M71 460L37 0h438l-34 460-185 52z"/>
      <path fill="#EF652A" d="M256 472V40h202l-28 322z"/>
      <path fill="#EBEBEB" d="M256 176h-83v50h83v46h-83v-46h-49v94h132v90l81-22 4-46h-49v26l-36 10v-91z"/>
      <path fill="#EBEBEB" d="M256 90h-132v46h132z"/>
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path fill="#1572B6" d="M71 460L37 0h438l-34 460-185 52z"/>
      <path fill="#33A9DC" d="M256 472V40h202l-28 322z"/>
      <path fill="#EBEBEB" d="M256 176h-83v50h83v46h-83v-46h-49v94h132v90l81-22 4-46h-49v26l-36 10v-91z"/>
      <path fill="#FFFFFF" d="M256 90h-132v46h132z"/>
    </svg>
  ),
  laravel: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 6.5v11c0 .8-.4 1.5-1.1 1.9l-9 5.2c-.7.4-1.5.4-2.2 0l-9-5.2C.4 19 .1 18.2.1 17.5V6.5c0-.8.4-1.5 1.1-1.9l9-5.2c.7-.4 1.5-.4 2.2 0l9 5.2c.6.4 1 1.1 1 1.9z" fill="#FF2D20" />
      <path d="M12 4.2l7.2 4.2v8.3L12 21l-7.2-4.2V8.4L12 4.2z" fill="#ffffff" opacity=".2" />
      <path d="M8.2 16.5h2v-4h4v-2h-4v-2h-2v8zM13.8 11.5h2v4h-2z" fill="#ffffff" />
    </svg>
  ),
  codeigniter: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0c-3.13 4.27-5.5 8.13-5.5 11.2 0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5C17.5 8.13 15.13 4.27 12 0zm0 14c-1.65 0-3-1.35-3-3 0-1.65 1.35-3 3-3s3 1.35 3 3c0 1.65-1.35 3-3 3z" fill="#EE4326" />
      <path d="M12 24c4.42 0 8-3.58 8-8 0-2.42-1.08-4.59-2.78-6.07C16 12 14 15 12 15s-4-3-5.22-5.07C5.08 11.41 4 13.58 4 16c0 4.42 3.58 8 8 8z" fill="#F05A28" />
    </svg>
  ),
  php: (
    <svg viewBox="0 0 120 75" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="37.5" rx="55" ry="34" fill="#777BB4" />
      <path d="M36.4 51.3v-27.1h6.6c4.6 0 7.4 2.1 7.4 5.9 0 3.7-2.8 5.8-7.4 5.8h-4.3v15.4h-2.3zm2.3-17.5h4.1c3.1 0 5-.9 5-3.6s-1.9-3.5-5-3.5h-4.1v7.1zm21.4 17.5v-11.7h-7.6v11.7h-2.3v-27.1h2.3v13.1h7.6v-13.1h2.3v27.1h-2.3zm22.4 0v-27.1h6.6c4.6 0 7.4 2.1 7.4 5.9 0 3.7-2.8 5.8-7.4 5.8h-4.3v15.4h-2.3zm2.3-17.5h4.1c3.1 0 5-.9 5-3.6s-1.9-3.5-5-3.5h-4.1v7.1z" fill="#ffffff" />
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" fill="#1ABC9C" />
      <path d="M8 12c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" fill="#19B5FE" />
      <path d="M8 4c-2.21 0-4 1.79-4 4s1.79 4 4 4h4V4H8z" fill="#F24E1E" />
      <path d="M16 4c0 2.21-1.79 4-4 4h4V4z" fill="#FF7262" />
      <path d="M12 12H8v4h4v-4z" fill="#A259FF" />
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.82 12.86c-.57-.82-1.32-1.52-2.22-2.07.69.1 1.37.16 2.05.16-.14-.5-.38-.97-.7-1.38-.85-1.15-2.05-1.98-3.4-2.38.16.5.24 1.01.24 1.53-.73-.41-1.54-.7-2.4-.85.16.5.24 1.01.24 1.53-2.07-.61-4.21-.77-6.3-.49-.7-.82-1.51-1.51-2.4-2.07v.14c.69.4 1.32.9 1.88 1.52-.77.16-1.52.41-2.22.76 1.07.4 2.05.97 2.9 1.72-2.14.77-3.9 2.22-5 4.14-.14.24-.26.49-.38.75 1.15-.4 2.38-.64 3.63-.73-.5.5-.9 1.11-1.19 1.79.76-.32 1.59-.57 2.4-.73-.24.5-.4.1.4.1.85-.24 1.72-.41 2.62-.49-.44.5-.8 1.07-1.07 1.72.99-.4 2.07-.7 3.2-.85a18.23 18.23 0 0 0-4.08 6.84c.32.1.66.16.99.18 1.15-.36 2.22-.97 3.1-1.8.44-.41.82-.9 1.11-1.42.5-.24.97-.57 1.38-.99.57.1.1.1.1.1a7.14 7.14 0 0 0 4.14-1.53c-.34-.34-.73-.61-1.15-.82.48-.44.89-.97 1.21-1.56.24.41.4.87.52 1.35.32-.48.57-1 .73-1.56z" fill="#00758F"/>
      <path d="M12.98 10.97c-.32.41-.7.77-1.15 1.07.41-.5.73-1.07.94-1.69-.57.34-1.21.61-1.88.76.32-.41.6-.9.82-1.42-.76.36-1.59.61-2.46.76.3-.41.57-.9.76-1.42-1.32.46-2.58.64-3.79.57.9-.41 1.76-.97 2.49-1.69a6.83 6.83 0 0 0-4.14 1.53c1.07.41 2.05.97 2.9 1.72-1.63.57-3.1 1.56-4.24 2.87 1.07-.41 2.22-.64 3.4-.7.41.5.8.97 1.25 1.38-.99-.32-1.98-.82-2.87-1.52.82 1.11 1.94 1.94 3.22 2.49-.69-.32-1.32-.73-1.88-1.25.99.77 2.18 1.32 3.47 1.58-.57-.32-1.11-.73-1.56-1.21.99.77 2.14 1.3 3.4 1.53a5.95 5.95 0 0 1-3.66.99v.14c1.88-.1 3.59-.97 4.75-2.38v-.14z" fill="#F29111"/>
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
};

// Item configuration
const itemsRow1 = [
  { name: 'HTML5', logo: techLogos.html5 },
  { name: 'CSS3', logo: techLogos.css3 },
  { name: 'JavaScript', logo: techLogos.javascript },
  { name: 'React JS', logo: techLogos.react },
  { name: 'PHP', logo: techLogos.php }
];

const itemsRow2 = [
  { name: 'Laravel', logo: techLogos.laravel },
  { name: 'CodeIgniter 4', logo: techLogos.codeigniter },
  { name: 'Figma', logo: techLogos.figma },
  { name: 'MySQL', logo: techLogos.mysql },
  { name: 'GitHub', logo: techLogos.github }
];

// Helper to repeat items to make scrolling continuous
const repeatedItems1 = [...itemsRow1, ...itemsRow1, ...itemsRow1, ...itemsRow1, ...itemsRow1];
const repeatedItems2 = [...itemsRow2, ...itemsRow2, ...itemsRow2, ...itemsRow2, ...itemsRow2];

const wrapValue = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

// Parallax Scroll Row Component
function VelocityRow({ items, baseVelocity = 1 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  // Maps the scroll velocity (speed of scrolling) to a multiplier factor
  // Maps the scroll velocity (speed of scrolling) to a multiplier factor
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2], {
    clamp: false
  });

  // Calculate wrap range so the scroller loops smoothly
  // Since we duplicate the list 5 times, wrapping between -20% and -40% works perfectly
  const x = useTransform(baseX, (v) => `${wrapValue(-20, -40, v)}%`);

  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000) * 4;

    // Change direction if scrolling velocity switches sign
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="tech-velocity-scroller-container">
      <motion.div className="tech-velocity-scroller" style={{ x }}>
        {items.map((item, index) => (
          <div key={index} className="tech-item-card">
            <div className="tech-item-icon">{item.logo}</div>
            <span className="tech-item-name">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const TechStack = () => {
  return (
    <section id="tech-stack" className="section tech-stack-section">
      <div className="bg-blob bg-blob-2"></div>
      <div className="container">
        <h2 className="section-title">Tech <span className="text-gradient">Stack</span></h2>

        <div className="tech-velocity-wrapper">
          {/* Row 1: Scrolling Left, base velocity positive */}
          <VelocityRow items={repeatedItems1} baseVelocity={-0.6} />

          {/* Row 2: Scrolling Right, base velocity negative */}
          <VelocityRow items={repeatedItems2} baseVelocity={0.6} />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
