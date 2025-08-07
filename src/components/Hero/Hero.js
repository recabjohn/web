import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      image: '/pics/1.jpg',
      title: 'Welcome to Kamaraj College of Engineering & Technology',
      subtitle: 'Excellence in Engineering Education'
    },
    {
      id: 2,
      image: '/pics/Digital_Library.JPG',
      title: 'State-of-the-Art Infrastructure',
      subtitle: 'Modern Labs and Research Facilities'
    },
    {
      id: 3,
      image: '/pics/489A4635.JPG',
      title: 'NBA Accredited Programs',
      subtitle: 'Quality Education with Industry Standards'
    },
    {
      id: 4,
      image: '/pics/1R1A5649.JPG',
      title: 'Outstanding Placement Records',
      subtitle: 'Building Careers for Tomorrow'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.image} alt={slide.title} />
            <div className="slide-content">
              <div className="container">
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
        
        <button className="slider-btn prev-btn" onClick={prevSlide}>
          &#8249;
        </button>
        <button className="slider-btn next-btn" onClick={nextSlide}>
          &#8250;
        </button>
        
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
