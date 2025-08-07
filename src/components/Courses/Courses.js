import React from 'react';
import './Courses.css';

const Courses = () => {
  const courses = [
    {
      id: 1,
      name: 'B.Tech Artificial Intelligence and Data Science',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9670.gif',
      isNBAAccredited: false
    },
    {
      id: 2,
      name: 'B.Tech Bio-Technology',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9564.gif',
      isNBAAccredited: true
    },
    {
      id: 3,
      name: 'B.E Civil Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/civil_XAopAeK.gif',
      isNBAAccredited: false
    },
    {
      id: 4,
      name: 'B.E Computer Science and Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9661.gif',
      isNBAAccredited: true
    },
    {
      id: 5,
      name: 'B.E Electronics and Communication Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9142.gif',
      isNBAAccredited: true
    },
    {
      id: 6,
      name: 'B.E Electrical and Electronics Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9226.gif',
      isNBAAccredited: true
    },
    {
      id: 7,
      name: 'B.Tech Information Technology',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9689.gif',
      isNBAAccredited: true
    },
    {
      id: 8,
      name: 'B.E Mechanical Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9432.gif',
      isNBAAccredited: true
    },
    {
      id: 9,
      name: 'B.E Mechatronics Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9732.gif',
      isNBAAccredited: true
    },
    {
      id: 10,
      name: 'M.E Communication & Networking',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9164.gif',
      isNBAAccredited: false
    },
    {
      id: 11,
      name: 'M.E Power Systems Engineering',
      image: 'https://www.kamarajengg.edu.in/media/courses/DNS_9241.gif',
      isNBAAccredited: false
    }
  ];

  return (
    <section className="courses" id="courses">
      <div className="container">
        <div className="section-header">
          <h2>Courses Offered</h2>
          <p>Choose from our wide range of engineering programs</p>
        </div>
        
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-image">
                <img src={course.image} alt={course.name} />
                {course.isNBAAccredited && (
                  <div className="nba-badge">NBA Accredited</div>
                )}
              </div>
              <div className="course-content">
                <h3>{course.name}</h3>
                {course.isNBAAccredited && (
                  <span className="nba-indicator">*</span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="nba-note">
          <p><strong>* NBA Accredited</strong></p>
        </div>
      </div>
    </section>
  );
};

export default Courses;
