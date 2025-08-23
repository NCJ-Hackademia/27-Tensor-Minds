import React, { useEffect, useRef, useState } from 'react';
import '../styles/stars.css';

// Import space images
const spaceBg1 = 'https://images.unsplash.com/photo-1462331940025-496dfbfc2674?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
const spaceBg2 = 'https://images.unsplash.com/photo-1506318137071-a8e06380a7b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
const sunHalo = 'https://images.unsplash.com/photo-1534791098769-024c5dcaa6e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
const cmeImage = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';

const StarsBackground = () => {
  const containerRef = useRef(null);
  const [currentBg, setCurrentBg] = useState(0);
  const backgrounds = [
    { type: 'image', src: spaceBg1, opacity: 0.7 },
    { type: 'image', src: spaceBg2, opacity: 0.7 },
    { type: 'image', src: sunHalo, opacity: 0.8 },
    { type: 'image', src: cmeImage, opacity: 0.8 },
    { type: 'gradient', colors: ['#0f2027', '#203a43', '#2c5364'], opacity: 0.6 },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing stars and background
    container.innerHTML = '';

    // Create stars with different sizes and effects
    const starCount = 300;
    const stars = [];
    const shootingStars = [];

    // Create regular stars
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      
      // Random size between 1-4px with some variation
      const size = Math.random() > 0.9 ? 
        Math.random() * 3 + 2 :  // Brighter stars
        Math.random() * 1.5 + 0.5;  // Dimmer stars
      
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      
      // Random position
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      
      // Random animation duration between 2-8s for varied twinkling
      const duration = Math.random() * 6 + 2;
      star.style.setProperty('--duration', `${duration}s`);
      
      // Random delay for animation
      star.style.animationDelay = `${Math.random() * 10}s`;
      
      // Add glow effect to some stars
      if (Math.random() > 0.7) {
        star.style.boxShadow = `0 0 ${size * 2}px ${size / 2}px rgba(255, 255, 255, 0.3)`;
      }
      
      container.appendChild(star);
      stars.push(star);
    }

    // Create shooting stars
    const createShootingStar = () => {
      if (Math.random() > 0.1) return;
      
      const shootingStar = document.createElement('div');
      shootingStar.className = 'shooting-star';
      shootingStar.style.left = `${Math.random() * 100}%`;
      shootingStar.style.top = `${Math.random() * 30}%`;
      shootingStar.style.animationDuration = `${Math.random() * 2 + 1}s`;
      
      container.appendChild(shootingStar);
      shootingStars.push(shootingStar);
      
      // Remove after animation
      setTimeout(() => {
        if (shootingStar.parentNode === container) {
          container.removeChild(shootingStar);
        }
      }, 2000);
    };

    // Create shooting stars periodically
    const shootingStarInterval = setInterval(createShootingStar, 3000);

    // Change background periodically
    const bgChangeInterval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 15000);

    // Cleanup function
    return () => {
      clearInterval(shootingStarInterval);
      clearInterval(bgChangeInterval);
      
      stars.forEach(star => {
        if (star.parentNode === container) {
          container.removeChild(star);
        }
      });
      
      shootingStars.forEach(star => {
        if (star.parentNode === container) {
          container.removeChild(star);
        }
      });
    };
  }, []);

  // Get current background
  const currentBackground = backgrounds[currentBg % backgrounds.length];
  
  // Set background style based on type
  const bgStyle = currentBackground.type === 'image' 
    ? { 
        backgroundImage: `url(${currentBackground.src})`,
        opacity: currentBackground.opacity || 0.7
      }
    : {
        background: `linear-gradient(135deg, ${currentBackground.colors.join(', ')})`,
        opacity: currentBackground.opacity || 0.6
      };

  return (
    <div className="stars-container">
      <div className="stars-bg" style={bgStyle}></div>
      <div ref={containerRef} className="stars"></div>
      
      {/* Add some space particles */}
      {[...Array(20)].map((_, i) => (
        <div 
          key={i}
          className="space-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${Math.random() * 10 + 5}s`,
          }}
        />
      ))}
    </div>
  );
};

export default StarsBackground;
