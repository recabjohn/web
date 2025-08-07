import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <div className="top-links">
            <a href="#admission">Admission</a>
            <a href="#anna-university">Anna University Affiliation</a>
            <a href="#aicte">AICTE</a>
            <a href="#mandatory">Mandatory Disclosure</a>
            <a href="#iqac">IQAC</a>
            <a href="#nba">NBA</a>
            <a href="#naac">NAAC</a>
            <a href="#nirf">NIRF</a>
            <a href="#alumni">Alumni</a>
            <a href="#gallery">Gallery</a>
            <a href="#student-corner">Student Corner</a>
            <a href="#faculty-corner">Faculty Corner</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
      
      <div className="main-header">
        <div className="container">
          <img 
            src="/pics/Logo.svg" 
            alt="Kamaraj College Logo" 
            className="header-logo"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
