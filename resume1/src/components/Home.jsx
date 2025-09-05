import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import img from "../assets/kunj.webp"; // update path if needed

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

  return (
    <Container
      fluid
      className="d-flex align-items-center"
      style={{
        background: "#111",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        padding: "3rem 1rem",
      }}
    >
      <Row className="align-items-center w-100">
        {/* LEFT TEXT */}
        <Col
          xs={12}
          md={6}
          className="text-center text-md-start"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
            marginBottom: "2rem",
          }}
        >
          <h5
            style={{
              color: "#e4e4e4",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            Welcome
          </h5>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              marginBottom: "15px",
            }}
          >
            Hi, I'm <span style={{ color: "#62d6ff" }}>Kunjkumar Patel</span>
          </h1>

          <h2
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.8rem)",
              fontWeight: 500,
              marginBottom: "20px",
              color: "#bdbdbd",
            }}
          >
            Frontend Developer
          </h2>

          <p
            style={{
              maxWidth: "520px",
              margin: "0 auto 24px auto",
              fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
              lineHeight: 1.7,
              color: "#e0e0e0",
            }}
          >
            I build clean, modern, and user-focused web applications. With a
            passion for design and code, I turn ideas into interactive
            experiences.
          </p>

          <div
            className="d-flex flex-wrap justify-content-center justify-content-md-start"
            style={{ gap: "12px" }}
          >
            <Button
              variant="light"
              href="/resume.pdf"
              download
              style={{
                padding: "12px 22px",
                borderRadius: "30px",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Download Resume
            </Button>
            <Button
              variant="outline-light"
              href="#contact"
              style={{
                padding: "12px 22px",
                borderRadius: "30px",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Contact Me
            </Button>
          </div>
        </Col>

        {/* RIGHT IMAGE */}
        <Col
          xs={12}
          md={6}
          className="d-flex justify-content-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease 0.3s",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "340px",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={img}
              alt="Profile"
              style={{ width: "100%", height: "auto", display: "block" }}
              onMouseOver={(e) =>
                (e.currentTarget.parentElement.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.parentElement.style.transform = "scale(1)")
              }
            />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default HeroSection;
