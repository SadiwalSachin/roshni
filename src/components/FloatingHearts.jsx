import React, { useEffect } from 'react';

const FloatingHearts = () => {
  useEffect(() => {
    const createHeart = () => {
      const heart = document.createElement('div');
      heart.innerHTML = '❤️';
      heart.style.position = 'fixed';
      heart.style.fontSize = `${Math.random() * 20 + 10}px`;
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.top = '100vh';
      heart.style.opacity = Math.random() * 0.5 + 0.3;
      heart.style.pointerEvents = 'none';
      heart.style.zIndex = '-1';
      
      document.body.appendChild(heart);

      const animationDuration = Math.random() * 5 + 5;
      heart.style.transition = `all ${animationDuration}s linear`;
      
      // Move heart upward
      setTimeout(() => {
        heart.style.transform = `translateY(-${window.innerHeight + 100}px)`;
        heart.style.opacity = '0';
      }, 10);

      // Remove heart after animation completes
      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
      }, animationDuration * 1000);
    };

    // Create initial hearts
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        createHeart();
      }, i * 1000);
    }

    // Create hearts periodically
    const interval = setInterval(createHeart, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return null;
};

export default FloatingHearts;