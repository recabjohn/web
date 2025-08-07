import React from 'react';
import './Footer.css';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', link: '#about' },
    { name: 'Department', link: '#department' },
    { name: 'Admission Policy', link: '#admission' },
    { name: 'Placements', link: '#placements' },
    { name: 'Anti Ragging', link: '#anti-ragging' },
    { name: 'Infrastructure', link: '#infrastructure' },
    { name: 'Programme', link: '#programme' },
    { name: 'NAAC', link: '#naac' },
    { name: 'Grievance Form', link: '#grievance' },
    { name: 'NBA Accreditation Status', link: '#nba' },
    { name: 'Careers', link: '#careers' },
    { name: 'Mandatory Disclosure', link: '#disclosure' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>KAMARAJ COLLEGE OF ENGINEERING & TECHNOLOGY</h3>
            <p>S.P.G.Chidambara nadar - C.Nagammal Campus</p>
            <p>S.P.G.C. Nagar, K.Vellakulam-625 701</p>
            <p>Near Virudhunagar</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="links-grid">
              {quickLinks.map((link, index) => (
                <a key={index} href={link.link} className="footer-link">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            <p>Copyright © 2025, Developed by Kamaraj Engineering College Website Team</p>
            <p>Total Website Visitors: 1,153,859</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
