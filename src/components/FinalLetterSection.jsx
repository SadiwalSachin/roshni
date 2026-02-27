import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import AnimatedButton from './AnimatedButton';

const FinalLetterSection = ({ onShowGallery }) => {
  useEffect(() => {
    // Trigger confetti animation on component mount
    const canvasConfetti = confetti.create(document.getElementById('confetti-canvas'), {
      resize: true,
      useWorker: true
    });

    // Create confetti effect
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      }));
      confetti(Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      }));
    }, 250);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="final-letter-section background-gradient">
      <canvas id="confetti-canvas" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}></canvas>
      <div className="container">
        <div className="letter-content">
          <h2 className="section-title heading-font fade-in">A Letter to My Friend Roshni</h2>

          <div className="letter-text card fade-in" style={{ animationDelay: '0.3s' }}>
            <p>Haa to Roshni,</p>

            <p>Me sachin sadiwal ruin wall janti hogi tu to vesse</p>

            <p>To happy birthday to you roshuu , roshni</p>

            <p>jaldi se naukri kar fir muze payment karna muze ghumne jana hai har jagah. heheheheeheh</p>

            <p>I wish tuze sab mile jo tu chahe har ek chij tera result bohot acche aaye .</p>

            <p>agli baar kuch accha karunga </p>

            <p className="signature heading-font">ME SACHIN SADIWAL</p>
          </div>

          <div className="closing-message fade-in" style={{ animationDelay: '0.6s' }}>
            <h3 className="heading-font">Achha tha na essa hi bolna okay hehehehehe</h3>
            <div style={{ marginTop: '40px' }}>
              <AnimatedButton onClick={onShowGallery}>
                Apan ghume
              </AnimatedButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalLetterSection;