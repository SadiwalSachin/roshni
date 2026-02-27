import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/animations.css'; // Import the animations stylesheet
import LandingPage from './components/LandingPage';
import TimelineSection from './components/TimelineSection';
import FinalLetterSection from './components/FinalLetterSection';
import GalleryPage from './components/GalleryPage';
import FloatingHearts from './components/FloatingHearts';
import { animateOnScroll } from './utils/animations';

function App() {
  const [showJourney, setShowJourney] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const handleStartJourney = () => {
    setShowJourney(true);
    // Scroll to next section smoothly
    setTimeout(() => {
      document.querySelector('.timeline-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  const handleShowGallery = () => {
    setShowGallery(true);
    setTimeout(() => {
      document.querySelector('.gallery-page')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    // Initialize scroll animations
    animateOnScroll();
  }, []);

  return (
    <div className="App">
      <FloatingHearts />
      {!showJourney ? (
        <LandingPage onStartJourney={handleStartJourney} />
      ) : (
        <>
          <TimelineSection />
          <FinalLetterSection onShowGallery={handleShowGallery} />
          {showGallery && <GalleryPage />}
        </>
      )}
    </div>
  );
}

export default App;