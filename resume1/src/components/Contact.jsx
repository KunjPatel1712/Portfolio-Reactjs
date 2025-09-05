import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contactpage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message submitted successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Container
      fluid
      style={{
        padding: "60px 20px",
        background: "#111",
        color: "#fff",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        minHeight: "80vh",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#62d6ff",
          fontWeight: 700,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
        }}
      >
        📬 Get In Touch
      </h2>

      <Row className="g-4">
        {/* Contact Info Card */}
        <Col md={5}>
          <Card
            style={{
              background: "#1a1a1a",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            }}
          >
            <Card.Body>
              <Card.Title style={{ fontWeight: 700, marginBottom: 20, color: "#62d6ff" }}>
                Let's Connect
              </Card.Title>
              <Card.Text style={{ fontSize: "1.05rem", marginBottom: 20 , color:"white"}}>
                Feel free to reach out through any of these channels:
              </Card.Text>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#e4e4e4",
                  marginBottom: 15,
                }}
              >
                <FaEnvelope size={22} color="#62d6ff" />
                <a href="mailto:kunjsp1712@gmail.com" style={{ color: "#62d6ff", textDecoration: "none" }}>
                  kunjsp1712@gmail.com
                </a>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#e4e4e4",
                  marginBottom: 15,
                }}
              >
                <FaPhone size={22} color="#62d6ff" />
                <a href="tel:+919328385286" style={{ color: "#62d6ff", textDecoration: "none" }}>
                  +91 93283 85286
                </a>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#e4e4e4",
                }}
              >
                <FaMapMarkerAlt size={22} color="#62d6ff" />
                <span>1067, Om Nagar, Dindoli, Surat</span>
              </div>

              <div style={{ display: "flex", gap: 20, marginTop: 25 }}>
                <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" style={{ color: "#62d6ff" }}>
                  <FaLinkedin size={28} />
                </a>
                <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" style={{ color: "#62d6ff" }}>
                  <FaGithub size={28} />
                </a>
                <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer" style={{ color: "#62d6ff" }}>
                  <FaTwitter size={28} />
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Contact Form Card */}
        <Col md={7}>
          <Card
            style={{
              background: "#1a1a1a",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            }}
          >
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group controlId="formName" className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: "#62d6ff" }}>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      background: "#222",
                      border: "none",
                      color: "#eee",
                      fontSize: "1rem",
                      borderRadius: "8px",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <Form.Group controlId="formEmail" className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: "#62d6ff" }}>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      background: "#222",
                      border: "none",
                      color: "#eee",
                      fontSize: "1rem",
                      borderRadius: "8px",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <Form.Group controlId="formSubject" className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: "#62d6ff" }}>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      background: "#222",
                      border: "none",
                      color: "#eee",
                      fontSize: "1rem",
                      borderRadius: "8px",
                      padding: "12px",
                    }}
                  />
                </Form.Group>

                <Form.Group controlId="formMessage" className="mb-4">
                  <Form.Label style={{ fontWeight: 600, color: "#62d6ff" }}>Your Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    style={{
                      background: "#222",
                      border: "none",
                      color: "#eee",
                      fontSize: "1rem",
                      borderRadius: "8px",
                      padding: "12px",
                      resize: "vertical",
                    }}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  style={{
                    background: "#62d6ff",
                    border: "none",
                    width: "100%",
                    padding: "12px",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    borderRadius: "30px",
                    cursor: "pointer",
                    transition: "background 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = "#48a7d8";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = "#62d6ff";
                  }}
                >
                  Send Message
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contactpage;
