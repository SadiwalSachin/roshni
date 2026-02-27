import React, { useEffect, useRef } from 'react';
import amulImg from '../assets/amul.jpeg';
import tekriImg from '../assets/first-tekri-1.jpg';
import raisenImg from '../assets/raisen-trip.jpg';
import birthdayDbImg from '../assets/sachin-birthday-db.jpg';
import birthdaySairImg from '../assets/sachin-birthday-sair-sapata.jpg';

const TimelineSection = () => {
  const sectionRef = useRef(null);
  const timelineItems = useRef([]);

  const memories = [
    {
      date: "18 July 2024",
      title: "Pehli baar amul pe no save kiya",
      description: "Pehla din the jab no save kiya , jis din bhagwan aaye . heheheheheehe  pata hai total kitne log aaye , ROSHNI , ROSHU , DETECTIVE SAHU JI",
      imageUrl: amulImg
    },
    {
      date: "Bhul gya sorry",
      title: "Maja aaya isme heheheheeh",
      description: "Bada maza aaya tha jab apan photo khich rahe the.",
      imageUrl: tekriImg
    },
    {
      date: "1 Feb 2025",
      title: "Sanchi Trip",
      description: "Yr bade maze aaye is tem tak apan bhout acche dost ban gaye the . Isi din vo 8K ki sacchai bhi samne aayi thi . Or gadhu bhi shayd chala gya the lekin wapis aa gya tha",
      imageUrl: raisenImg
    },
    {
      date: "08 Aug 2025",
      title: "Sanchi Trip",
      description: "Mere birthday pe db gaye the .",
      imageUrl: birthdayDbImg
    }
  ];

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrolled = window.scrollY;
        const parallaxElements = sectionRef.current.querySelectorAll('.parallax-bg');
        parallaxElements.forEach((element, index) => {
          const speed = 0.5 - (index * 0.1);
          element.style.transform = `translateY(${scrolled * speed}px)`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced card animations on scroll
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated-card');
          entry.target.classList.remove('hidden-card');
        }
      });
    }, observerOptions);

    // Observe all timeline items
    timelineItems.current.forEach(item => {
      if (item) {
        observer.observe(item);
      }
    });

    return () => {
      timelineItems.current.forEach(item => {
        if (item) {
          observer.unobserve(item);
        }
      });
    };
  }, []);

  return (
    <section className="timeline-section background-gradient parallax-section" ref={sectionRef} id="journey">
      {/* Parallax background layers */}
      <div className="parallax-bg layer-1"></div>
      <div className="parallax-bg layer-2"></div>

      <div className="container">
        <h2 className="section-title heading-font">The Day Everything Started</h2>
        <p className="section-subtitle body-font">Our beautiful journey filled with unforgettable moments</p>

        <div className="timeline-container">
          {memories.map((memory, index) => (
            <div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} hidden-card`}
              ref={el => timelineItems.current[index] = el}
            >
              <div className="timeline-content">
                <div className="timeline-line"></div>
                <div className="timeline-card card">
                  <h3>{memory.date}</h3>
                  <h4 className="heading-font">{memory.title}</h4>
                  {memory.imageUrl && (
                    <img src={memory.imageUrl} alt={memory.title} className="memory-image" />
                  )}
                  <p>{memory.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;