import React, { useState, useEffect } from 'react';
import './Announcements.css';

const Announcements = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const announcements = [
    {
      id: 1,
      text: "⚜️ Passed out Students Results - UG (R2017, R2020, R2021 (Passed out Only)) - April 2025 Results",
      link: "https://kamarajengg.edu.in/results"
    },
    {
      id: 2,
      text: "⚜️ Guidelines for DOTE Admitted Candidates Document",
      link: "https://kamarajengg.edu.in/media/news/GUIDELINES.pdf"
    },
    {
      id: 3,
      text: "⚜️ Admission Open 2025-2026 Fee Concession for Merit Students",
      link: "https://kamarajengg.edu.in/static/images/admission/Admission%202025-2026%20-%20Fee%20Concession%20Details.jpg"
    },
    {
      id: 4,
      text: "⚜️ Anna University E-Resource Consortium Remote Access",
      link: "https://access.auerc.com/kcoeata"
    },
    {
      id: 5,
      text: "⚜️ News Today",
      link: "https://kamarajengg.edu.in/media/news/today_news/today_news.jpeg"
    }
  ];

  const repetitions = isMobile ? 2 : 3;

  return (
    <div className="announcements">
      <div className="container">
        <div className="announcements-marquee">
          <div className="announcements-track">
            {Array.from({ length: repetitions }, (_, index) =>
              announcements.map((announcement) => (
                <div key={`${index}-${announcement.id}`} className="announcement-item">
                  <a href={announcement.link} className="announcement-link">
                    {announcement.text}
                  </a>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
