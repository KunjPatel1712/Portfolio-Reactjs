import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#111",
        color: "#fff",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        padding: "30px 20px",
        marginTop: "auto",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left: Logo and Name */}
          <Col xs={12} md={4} className="mb-4 mb-md-0 d-flex align-items-center">
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAA5FBMVEX///8AADL///v///0AATEDATMAABX//v8AATcAAC+kpK////oAADUAACU3N08AAC0AACgAACBhYXgNDy9RUmTQz94AAB0AAAAAABAAABQAABgAACEAACsAACcAAAvw8fcDADlfYHZpaYGqqrAoKjg2OEovL0loZ3Owr74vLz86Ok09PVZLS2KBgJOenq24ucZpbH6PjqPHyNGHipl1donFwtG7us7h5O8fIDoeGzr39f/X1+FLSmLg4OWbnbEfHzcWETetrMl9fYy6ub1EQ1BLS2UfGz+AfZY1M1fMzOJUVGFycnpETEAsAAAKE0lEQVR4nO2cDXvathbHJVtCVizHsAQDxsGkXTOWJtCkSUnhbsu67va+fP/vc8+RebGxKWT33hWz83vyNAkWbvVHOm86LmMEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQfyZuG72h7sGfnfghdUAl6nse25I8R3u8vr69dUrDN+9/LEeOD78m5XF/q4USOD6vrOcneP7mSjZ1QL4unIdB9/iri7COPzF3hxug684eMNvNcWX4jrs9ffXp3nenF61XatJJorvs/ab0+KYHN//kCrl+IqNflyPefv25vJ2PJnPUBffVe5a1sMHNDnphNoSIlonSdxmmSZ4GdbNJL4QfDFoDYwVIuy8mylcS+pucBGubpMkQT+OO73W9fg+ZSCrX5tVApP22UnDCIRbpBQimjtOpokDnzFIkpihZ4eIAlKE3fe40Xx/9hAbT4rcjTgODpNefHU7V6xOqmSa2LmCHBbBC5qwUaspJZeiBJfJYIx7w3fT7xrGLCWxd+ELCbkIW9H5I9yqNpow1MQz0lg8+2X61p4wVAwu9zRMMBTZiIVu8B1+biYfmEILOz2NJK6S7JrnwRfqoQVsJdDIhN2bNrOerBbCOKgJfq4L4AfZauOeUWhf2UnfSL66ut4VMCx4mjPYWg5rfwzk5pAVuMakl/RvUxcdUB1EqdYEbCsuEpeNO/bDL2kCe6l1NbXOlt0HzfKQnCYgimfCweepjXtqwBZNIC4BQ8HuetLwsiS4KeLLVEHUwcBvBcaUllJRE7S/wcc2q4dLzjTJTcFqApEJroD3DXA45WmKJEw6DzNcJYy972gwL9sUWWBNUfNsXid7UqEJWIrbrgZrWZ4vhCDdO4bmlc0eutrztCiNqVBSNj9OaxG8lTQB+m0brD0MwGqUDYWQuhn/ClGd8ln6t57whibUVSLkjQxYIC1l61zVIfHZ1ATWuAnQnqh3vbJ1RVfLeTN4ZOiY2E/XgbHz5RXRS1kjIwY/Mwz1D3wLVWjCo3vHnb3qhuV5CTEcyuipnSUw7V/6ZS2W2Ci/cAcIYZrPM1xgtdNEhNG9m15GniztCKnBeETX6FRhYh8isMBmC3CnTdMrwTa17nCFfetJ76BsY8MwaqfnsTcsaQJxf8gblymEGY5S40EgeJIkzSqSJAQJPFN4P0TJ8nnm1FETrn/9HIeYsmxKghbh0wwNMFO/fb65Od/O9VMUJyWfJU1jxFx14KKUNBEaY9SymcTfjelC0oefs9o5r3Q+fuoJY2Pehdros/oP8FceOJua2A+zFIPBotEh2MwAPmVnLUdWd9q8I9YOfIhdWPrQlVIn3irsA9cunmZoiw6aCk14tQ82Mjh7ZApi169OSUF069iiI+yRLy0ZhiZnVSRvzd06asJLmTBo4g2Tp58wMdy19FeFa1AmvUqklgVzFU+Y/6fM7I9TqUkZ2Dvx71PXtwXpHaxEwSQykiIf0ErTG7FDL7ntoUlWfeu9S90XWEeUDnbQpGUwP8hpEr8++CLKbk3Q3UgxuFWLY4/9imVOdiTS7i9KkUtNvMbJwTue/TQJuycvjMexTAciQqwrh2sbK/lxaAKrJGlNXpriK5UVpVqSm7wmpjs6Bk285tk9e2lArmxdcvYUGlHQhHcnrJa+OI/kwemUOft/tssTZcx/HyJZ9MVcYHzyf5zP/4LdmjR/R0nK1mSbfcliE9cW4QbaE6HIxyfhx7SWcWxRkwSWSSmi2KNYNh9fRRoSnlxhEnKm4JU6dFe8hz2Rwcc5c/IrBQRxnN8uge+qwAuXb58hLy7kCAZzprBx+CZ2H18sg6SNB74rVTAcY687F8FXaCahKBYbbF4sghQ8dM3qbBWa8KEO7tGN5D5gn53EWDPaAlzBg+dCuQHjHN7/xCBhOvAy9T7rZDhMuhMMONZvQ022nP0J23EhjTEbr8PuScIp1qgP3KLsoQn4DZnEI+xEWToMPEiO+WbvRVaIyrpT7ArZUM3owR2WqNXO3PrbskcOiDM1YTxm66MZq4nBKee/lt8Wb+IbFQdpWjczhWWV2q+TbD5SY9lx2b5k21a2n5uXRYVoWOrm36fq4AvUbH9NRKi7d9bQZo0pL9PENqVc/DJnqgZHo3trorUxg1tsXUNb8CJNpBZ4ehhdzd3DP9tB9tQkOwHsPsyU7epaaLKzFrX4Dh4n7FxOWU2a2vbVRBosIjZe4dlmpklv17vWmhjZPxvP9qlbHgSl8x08x5ALJ5LDYOJiTHYKyPwsPhHr6fN1VyTPPLKALcPtD6IfPGR5ZB12TqUmMCm5VGcDI3vnKbPV51FH2rGL16XtIs2UyRTKEEl/8PxlXplZHyqlvSPAw/yjxWXFyZdtCI2up3igodSnrhx6OjtTtmtL4Akxxvv4hzf0wPsmrd7Z5Whmu4YPO07Ls6mJCGGp//N2YKsepWYLtLStNz8xa1HeNwxoIpcrRSeL9M/mhv2oN4iePn+aTBnz/Tq121doApOM2+xu0MSDzJIm3BuK6Me5Pe1jd91ELwpG2B578WrNl9vx5H6esuyo1HF3ny8fECVNxNADTdgowM6Ccl8A2syLZ7AP+ADHuCeWG8wzOppt3hw9jYNFN4Vl/G8xvT9E2RcbE7VhZzw2m9LjWbiVu4bexEvO7vGwwmGjhjDW00AerLupk2chwkKOmrTGWqr7HvFoZv7U51yXu2PRdoTBI7NN0ZMo1Fg8CoXHu2lWnq7RLqlmiyZYdZ/exBIb50uaaEyTJ0xhWPqYNI1nCpp86yn915R7QTNN0IamP/SGQx2WFkoYekMsqNju83stPMOPWxO+1AQjCvDJoMnm9hEaApCw8TOzzdbt50Dy5C+giWNVcdi4kZQ7dIwHcZ0nOmNma/jzp0Qm+ug0WU8akxjUxHGz/TNqJuBris3jEKpBSGcrieCSHTa9CoQcmkHKjkKS0nMZ4G1FtHweEC1t+7m5qcliB3HduGW2kIjPNFlNjoOSJjKniX32bXoK7sdUaCJ4gk9IWmt805MmPhJNFGpitq0T277mpucRti6KYlQrucaGLiyoQJac/qsXRkeiCa6T2JNrMk0Wzxez7DHY9NXAOmRZwvDG+cy65PSy0/iLaKLQbDrsfU+UBbEPcMnoJnV9iPPVQ+eINBngs9K5U6uk0V6VgDCftRWkVih04WwrO+6DdKfxOcUH9JX69xFp0n0+y/N8Ft2zfNZi98aHsy3A8Depa/vXap/oZKjKpmYQYR1mwGz9HV009nqdKiRfRWFxA7tL/BWuXRi50MteRw/k50ZhR72zeJ9zDIHaGvtk9eo/LsniUNsCW9AkC2urYFgxqkk5fl9y//NJnkKI/tVn6u3OOqplUslmJrdjxq5Tp3MKgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgi
         AIgiAIgiAIgiAIgiCIY+M/6TK0IXkK1VQAAAAASUVORK5CYII="  // Replace with your logo path
              alt="Logo"
              style={{
                height: "40px",
                width: "auto",
                borderRadius: "8px",
                marginRight: "12px",
              }}
            />
            
          </Col>

          {/* Right: Links and Social */}
          <Col xs={12} md={8}>
            <Row>
              {/* Quick Links */}
              <Col xs={6} md={6} className="mb-3 mb-md-0">
                <h5
                  style={{
                    color: "#62d6ff",
                    fontWeight: "700",
                    marginBottom: "20px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontSize: "clamp(1.2rem, 2vw, 1.4rem)",
                  }}
                >
                  Quick Links
                </h5>
                <ul
                  style={{
                    listStyle: "none",
                    paddingLeft: 0,
                    fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                    marginBottom: 0,
                  }}
                >
                  {["home", "about", "projects", "skills", "contact"].map(
                    (link) => (
                      <li key={link} style={{ marginBottom: "10px" }}>
                        <a
                          href={`#${link}`}
                          style={{
                            textDecoration: "none",
                            color: "#bdbdbd",
                            textTransform: "capitalize",
                            transition: "color 0.3s",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.color = "#62d6ff")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.color = "#bdbdbd")
                          }
                        >
                          {link}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </Col>

              {/* Social Links */}
              <Col xs={6} md={6}>
                <h5
                  style={{
                    color: "#62d6ff",
                    fontWeight: "700",
                    marginBottom: "20px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontSize: "clamp(1.2rem, 2vw, 1.4rem)",
                  }}
                >
                  Follow Me
                </h5>
                <div style={{ display: "flex", gap: 20, fontSize: "1.5rem" }}>
                  
                  
                  <a
                    href="https://instagram.com/imkunj17"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://linkedin.com/in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="https://github.com/KunjPatel1712"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaGithub />
                  </a>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>

        <hr style={{ borderColor: "#222", margin: "30px 0" }} />

        <p
          style={{
            color: "#777",
            textAlign: "center",
            fontSize: "0.9rem",
            marginTop: 0,
          }}
        >
          © {new Date().getFullYear()} Kunjkumar Patel. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
