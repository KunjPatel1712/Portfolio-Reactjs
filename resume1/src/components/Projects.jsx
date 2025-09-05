import React, { useRef, useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "../App.css";

import meesh from "../assets/meesho.png";
import panta from "../assets/panta.png";

const projects = [
  {
    title: "Meesho-Clone",
    description:
      "A responsive e-commerce web app built with React.js & Bootstrap, featuring CRUD operations, secure login/logout, cart management, and Razorpay payment integration.",
    image: meesh,
    link: "https://meesho-eight.vercel.app/",
    github: "https://github.com/your-username/meesho-clone",
  },
  {
    title: "Patagonia Provisions Clone",
    description:
      "A simple e-commerce website built with JavaScript and Bootstrap, featuring dynamic product listings from JSON and detailed product pages with images, prices, and descriptions.",
    image: panta,
    link: "https://patagonia-provisions-clone-front-hxk6fl0ru.vercel.app/",
    github: "https://github.com/your-username/patagonia-provisions-clone",
  },
  {
    title: "Tech Stack Next.js",
    description: "A real-time weather app using Next.js and WeatherAPI.",
    image: "https://via.placeholder.com/300x200?text=Weather",
    link: "#",
    github: "https://github.com/your-username/tech-stack-nextjs",
  },
];

const ProjectSlider = () => {
  const sectionRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <Container
      fluid
      ref={sectionRef}
      className={`py-5 ${isVisible ? "animate__animated animate__fadeInUp" : ""}`}
      style={{ backgroundColor: "#111", color: "#fff", fontFamily: "'Space Grotesk', Poppins, sans-serif" }}
    >
      <Row className="justify-content-center mb-4">
        <Col xs={12} className="text-center">
          <h2 style={{ color: "#62d6ff", fontWeight: 800 }}>🚀 My Projects</h2>
        </Col>
      </Row>

      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        style={{ paddingBottom: "40px" }}
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <Card
              className="h-100 shadow-lg border-0"
              style={{ backgroundColor: "#222", borderRadius: "20px" }}
            >
              <Card.Img
                variant="top"
                src={project.image}
                alt={project.title}
                style={{
                  borderRadius: "20px 20px 0 0",
                  height: "180px",
                  objectFit: "cover",
                }}
              />
              <Card.Body className="d-flex flex-column text-center text-md-start">
                <Card.Title style={{ color: "#62d6ff", fontWeight: 700 }}>
                  {project.title}
                </Card.Title>
                <Card.Text style={{ color: "#ccc", flexGrow: 1 }}>
                  {project.description}
                </Card.Text>
                <div className="d-flex justify-content-center justify-content-md-between mt-3 gap-2">
                  <Button
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#62d6ff",
                      border: "none",
                      borderRadius: "30px",
                      padding: "8px 18px",
                      fontWeight: 600,
                    }}
                  >
                    View Project
                  </Button>
                  <Button
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#fff",
                      color: "#111",
                      border: "none",
                      borderRadius: "30px",
                      padding: "8px 18px",
                      fontWeight: 600,
                    }}
                  >
                    GitHub
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
};

export default ProjectSlider;
