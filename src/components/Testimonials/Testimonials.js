import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: 'Mr. Bagavathi S (2009 - EEE)',
      image: 'https://picsum.photos/150/150?random=30',
      text: 'I kick started my career in Railway Signalling domain. The exposure during my college days greatly helped me in my professional career. My Alma mater instilled confidence, values along with technical knowledge that enabled me to grow in the later part. Currently, I am working at Signotech systems Pvt. Ltd. as a Senior Signalling Engineer. Thanks for Everything to my Alma mater'
    },
    {
      id: 2,
      name: 'Ms. Priya R (2012 - CSE)',
      image: 'https://picsum.photos/150/150?random=31',
      text: 'The Computer Science department at Kamaraj College provided me with a strong foundation in programming and software development. The faculty members were always supportive and encouraged innovative thinking. Today, I work as a Software Engineer at a leading tech company.'
    },
    {
      id: 3,
      name: 'Mr. Karthik M (2015 - MECH)',
      image: 'https://picsum.photos/150/150?random=32',
      text: 'The mechanical engineering program at Kamaraj College equipped me with both theoretical knowledge and practical skills. The state-of-the-art laboratories and experienced faculty helped me secure a position at a multinational automotive company.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Testimonials</h2>
          <p>What our alumni say about us</p>
        </div>
        
        <div className="testimonial-container">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                {testimonials[currentTestimonial].text}
              </p>
              <div className="testimonial-author">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4>{testimonials[currentTestimonial].name}</h4>
                </div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
