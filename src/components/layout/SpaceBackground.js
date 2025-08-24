import React, { useEffect } from 'react';
import './SpaceBackground.css';

const SpaceBackground = () => {
  useEffect(() => {
    // Create stars dynamically for a more natural look
    const createStars = () => {
      const stars = document.querySelector('.stars');
      if (!stars) return;
      
      // Clear existing stars
      stars.innerHTML = '';
      
      // Create 200 stars
      for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size between 1-3px
        const size = Math.random() * 2 + 1;
        
        // Random animation delay
        const delay = Math.random() * 5;
        
        // Random animation duration between 3-8s
        const duration = Math.random() * 5 + 3;
        
        star.style.cssText = `
          position: absolute;
          top: ${y}%;
          left: ${x}%;
          width: ${size}px;
          height: ${size}px;
          background: #fff;
          border-radius: 50%;
          animation: twinkle ${duration}s ease-in-out ${delay}s infinite alternate;
          box-shadow: 0 0 10px 1px rgba(255, 255, 255, 0.8);
        `;
        
        stars.appendChild(star);
      }
    };
    
    createStars();
    
    // Recreate stars on window resize
    const handleResize = () => createStars();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="space-background">
      <div className="stars"></div>
      <div className="twinkling"></div>
      <div className="shooting-stars">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="shooting-star"></div>
        ))}
      </div>
    </div>
  );
};

export default SpaceBackground;
