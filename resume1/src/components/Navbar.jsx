import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import '../index.css'; // Make sure this file includes any global font imports (e.g. Space Grotesk)

const NavbarComponent = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className="shadow-sm"
      style={{
        fontFamily: "'Space Grotesk', Poppins, sans-serif", // Same fonts as HeroSection
        backgroundColor: scrolled ? '#1a1a1a' : '#111',
        transition: 'background-color 0.3s ease-in-out',
      }}
    >
      <Container>
        <Navbar.Brand href="#home" style={{ color: '#62d6ff' }}>
          <img src="data:image/png;base64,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" alt=""  srcset="" style={{ height: "50px", width: "70px" }} />
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="navbar-nav" 
          style={{ backgroundColor: '#62d6ff' }} // Brand accent color for toggle button
        />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto" style={{ fontWeight: 500 }}>
            {['home', 'about', 'projects', 'skills', 'contact'].map(section => (
              <Nav.Link 
                key={section} 
                href={`#${section}`} 
                style={{ 
                  color: '#fff', 
                  padding: '10px 15px',
                  textTransform: 'capitalize',
                  transition: 'color 0.3s',
                  fontFamily: "'Space Grotesk', Poppins, sans-serif"
                }}
                onMouseEnter={e => e.target.style.color = '#62d6ff'}
                onMouseLeave={e => e.target.style.color = '#fff'}
              >
                {section}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
