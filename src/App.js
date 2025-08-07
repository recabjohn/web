import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Announcements from './components/Announcements/Announcements';
import Courses from './components/Courses/Courses';
import Statistics from './components/Statistics/Statistics';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Announcements />
      <Hero />
      <Courses />
      <Statistics />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
