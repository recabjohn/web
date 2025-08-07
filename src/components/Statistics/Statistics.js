import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Statistics.css';

const Statistics = () => {
  const [counters, setCounters] = useState({
    students: 0,
    faculty: 0,
    programmes: 0,
    placements: 0
  });
  
  const [isVisible, setIsVisible] = useState(false);
  const statisticsRef = useRef(null);

  const animateCounters = useCallback(() => {
    const finalValues = {
      students: 2500,
      faculty: 150,
      programmes: 15,
      placements: 95
    };
    
    const duration = 2000; // 2 seconds
    const stepTime = 20; // Update every 20ms
    const steps = duration / stepTime;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        students: Math.floor(finalValues.students * progress),
        faculty: Math.floor(finalValues.faculty * progress),
        programmes: Math.floor(finalValues.programmes * progress),
        placements: Math.floor(finalValues.placements * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(finalValues);
      }
    }, stepTime);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (statisticsRef.current) {
      observer.observe(statisticsRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, animateCounters]);

  const stats = [
    {
      id: 1,
      value: counters.students,
      label: 'Total Students'
    },
    {
      id: 2,
      value: counters.faculty,
      label: 'Total Faculty'
    },
    {
      id: 3,
      value: counters.programmes,
      label: 'Programmes'
    },
    {
      id: 4,
      value: `${counters.placements}%`,
      label: 'Placements'
    }
  ];

  return (
    <section className="statistics" ref={statisticsRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card">
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
