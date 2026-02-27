import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

const LandingPage = ({ onStartJourney }) => {
  const containerRef = useRef(null);

  // Load a few images from assets to scatter on landing
  const assetImages = import.meta.glob('../assets/**/*.{jpg,jpeg,png,webp}', { eager: true });
  const allImages = Object.entries(assetImages)
    .filter(([path]) => !path.includes('react.svg'))
    .map(([path, module]) => module.default || module);

  // Pick 6 random images for the landing page
  const scatterImages = allImages
    .sort(() => 0.5 - Math.random())
    .slice(0, 6)
    .map((url, index) => ({
      id: index,
      url,
      rotation: Math.random() * 20 - 10,
      // Random positions around the edges mostly
      top: `${Math.random() * 80 + 5}%`,
      left: `${Math.random() * 80 + 5}%`,
    }));

  return (
    <div className="landing-page background-gradient" ref={containerRef}>
      {/* Draggable background images */}
      {scatterImages.map((img) => (
        <motion.div
          key={img.id}
          drag
          dragConstraints={containerRef}
          initial={{ opacity: 0, scale: 0.5, rotate: img.rotation }}
          animate={{ opacity: 0.8, scale: 1 }}
          whileHover={{ scale: 1.1, opacity: 1, zIndex: 5 }}
          whileDrag={{ scale: 1.2, zIndex: 10 }}
          className="draggable-card card landing-scatter-card"
          style={{
            top: img.top,
            left: img.left,
            position: 'absolute',
            width: '150px',
            padding: '8px',
            zIndex: 1
          }}
        >
          <img src={img.url} alt="Memory" className="gallery-img" style={{ height: '100px' }} />
        </motion.div>
      ))}

      <div className="landing-content" style={{ position: 'relative', zIndex: 100 }}>
        <motion.h1
          className="main-heading heading-font"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Happy Birthday Roshni 😊
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <AnimatedButton
            className="start-journey-btn"
            onClick={onStartJourney}
            style={{ position: 'relative', zIndex: 101 }}
          >
            Let's Start
          </AnimatedButton>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;