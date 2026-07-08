import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import PhotoCard from './PhotoCard';
import './Hero.css';

const DecryptedText = ({ text }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let iteration = 0;
    let interval = null;
    
    interval = setInterval(() => {
      setDisplayText(() =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      
      if (iteration >= text.length) {
        clearInterval(interval);
      }
      
      iteration += 1 / 2; // Speed: reveals a letter every 2 ticks
    }, 30);
    
    return () => clearInterval(interval);
  }, [text, trigger]);

  // Trigger animation automatically every 1 minute (60,000ms)
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTrigger((prev) => prev + 1);
    }, 60000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <span 
      className="decrypted-text" 
      onMouseEnter={() => setTrigger(prev => prev + 1)}
      style={{ cursor: 'default', display: 'inline-block' }}
    >
      {displayText}
    </span>
  );
};

const GithubIcon = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="section hero-section">
      <div className="bg-blob bg-blob-1"></div>
      <div className="hero-inner">
        <div className="hero-grid">
          <div className="hero-content animate-fade-in">
            <span className="hero-greeting delay-100">Halo, saya</span>
            <h1 className="hero-title delay-200"><DecryptedText text={personalInfo.name} /></h1>
            <h2 className="hero-subtitle delay-300 text-gradient">
              Mahasiswa Teknik Informatika
            </h2>
            <p className="hero-desc delay-400">
              Saya adalah mahasiswa Teknik Informatika di Politeknik Negeri Cilacap dengan minat yang kuat pada pengembangan Front-End dan Desain UI/UX.
            </p>

            <div className="hero-cta delay-400">
              <a href="#projects" className="btn btn-primary">
                Lihat Proyek Saya
              </a>
              <a href={`mailto:${personalInfo.email}`} className="btn btn-outline">
                Hubungi Saya
              </a>
            </div>

            <div className="social-links delay-400">
              <a href="https://github.com/bagaswicaksono16" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Github">
                <GithubIcon size={24} />
              </a>
              <a href="https://www.linkedin.com/in/bagas-wicaksono-359090326/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <LinkedinIcon size={24} />
              </a>
              <a href="https://www.instagram.com/_bagaswicaksono_/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <InstagramIcon size={24} />
              </a>
            </div>
          </div>

          <div className="hero-lanyard animate-fade-in delay-200">
            <PhotoCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
