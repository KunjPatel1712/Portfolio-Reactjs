import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";

const skills = [
  { name: "HTML5", icon: "fab fa-html5", color: "#e34c26" },
  { name: "CSS3", icon: "fab fa-css3-alt", color: "#264de4" },
  { name: "Bootstrap 5", icon: "fab fa-bootstrap", color: "#563d7c" },
  { name: "JavaScript", icon: "fab fa-js-square", color: "#f7df1e" },
  { name: "React JS", icon: "fab fa-react", color: "#61DBFB" },
  { name: "Redux", icon: "fas fa-sync-alt", color: "#764abc" },
  { name: "Next JS", icon: "fas fa-forward", color: "white" },
  { name: "Node JS", icon: "fab fa-node-js", color: "#68A063" },
  { name: "Git", icon: "fab fa-git-alt", color: "#F1502F" },
  { name: "GitHub", icon: "fab fa-github", color: "#333" },
  { name: "VS Code", icon: "fas fa-code", color: "#007ACC" },
];

const SkillBox = ({ skill, index, hovered, setHovered }) => {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(ref.current);
        }
      },
      {
        threshold: 0.1,
      }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <Col
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${(index + 1) * 0.2}s, transform 0.6s ease ${(index + 1) * 0.2}s`,
      }}
    >
      <div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        style={{
          cursor: "pointer",
          padding: 20,
          borderRadius: 20,
          backgroundColor: hovered === index ? skill.color : "rgba(0, 0, 0, 0.85)",
          color: hovered === index ? "#fff" : skill.color,
          boxShadow:
            hovered === index
              ? "0 8px 20px rgba(0,0,0,0.4)"
              : "0 4px 10px rgba(0,0,0,0.15)",
          transition: "all 0.3s ease-in-out",
          userSelect: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "20px",
            background:
              hovered === index
                ? "rgba(255, 255, 255, 0.9)"
                : "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 12,
            transition: "background-color 0.3s ease",
          }}
        >
          <i
            className={skill.icon}
            style={{
              fontSize: 40,
              color: hovered === index ? skill.color : "#fff",
              transition: "transform 0.5s ease",
              transform: hovered === index ? "rotate(360deg)" : "rotate(0deg)",
            }}
            aria-hidden="true"
          ></i>
        </div>
        <div
          style={{
            fontWeight: 600,
            fontSize: "1rem",
          }}
        >
          {skill.name}
        </div>
      </div>
    </Col>
  );
};

const Skills = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <Container
      fluid
      style={{
        padding: "60px 5vw",
        backgroundColor: "#111",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          marginBottom: 40,
          fontWeight: 800,
          fontSize: "clamp(2rem, 5vw, 3rem)",
          color: "#62d6ff",
          userSelect: "none",
        }}
      >
        💻 My Tech Stack
      </h2>
      <Row xs={2} sm={3} md={3} lg={5} className="g-4">
        {skills.map((skill, i) => (
          <SkillBox
            key={i}
            skill={skill}
            index={i}
            hovered={hovered}
            setHovered={setHovered}
          />
        ))}
      </Row>
    </Container>
  );
};

export default Skills;
