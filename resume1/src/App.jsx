import React from 'react';


import './index.css';
import HeroSection from './components/Home';
  

import NavbarComponent from './components/Navbar';
import Skills from './components/Skills';
import ProjectSlider from './components/Projects';
import Contactpage from './components/Contact';
import Footer from './components/Footer';




const App = () => {
  return (
    <>
      <NavbarComponent />

      <section id="home" className="section">
        <HeroSection />
      </section>


      
     <section id="skills" className="section">
        <Skills/>
      </section>  
 <section id="projects" className="section">
        <ProjectSlider />
      </section>

     <section id="contact" className="section">
         <Contactpage/>  </section>
    <section id="footer" className="section">
    <Footer />
    </section>   
    </>
  );
};

export default App;
