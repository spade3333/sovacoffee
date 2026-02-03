import { Container, Row, Col, Card } from "react-bootstrap";
import tiktokIcon from "../assets/logo/tiktok.png";
import igIcon from "../assets/logo/instagram.png";
import waIcon from "../assets/logo/whatsapp.png";

function MediaSocial() {
  const socials = [
    {
      name: "TikTok",
      icon: tiktokIcon,
      url: "https://www.tiktok.com/@sovacoffee",
    },
    {
      name: "Instagram",
      icon: igIcon,
      url: "https://www.instagram.com/sovacoffee",
    },
    {
      name: "WhatsApp",
      icon: waIcon,
      url: "https://wa.me/628",
    },
  ];

  const colors = {
    bg: "#F5F5F3",
    card: "#ECEFF1",
    hover: "#D7CCC8",
    text: "#4E342E",
    muted: "#6B7280",
  };

  return (
    <section
      id="social"
      style={{
        backgroundColor: colors.bg,
        padding: "4.5rem 0",
      }}
    >
      <Container>
        {/* HEADING */}
        <h2
          className="text-center"
          style={{
            fontWeight: 700,
            color: colors.text,
            marginBottom: "0.4rem",
            letterSpacing: "0.8px",
          }}
        >
          Follow Us
        </h2>

        {/* SUBHEADING */}
        <p
          className="text-center"
          style={{
            fontSize: "0.9rem",
            color: colors.muted,
            marginBottom: "2.5rem",
          }}
        >
          Ikuti Sova Coffee untuk update menu, promo, dan suasana terbaru.
        </p>

        {/* SOCIAL CARDS */}
        <Row className="justify-content-center gx-3">
          {socials.map((item, index) => (
            <Col xs={4} sm={3} md={2} key={index}>
              <Card
                className="text-center border-0"
                style={{
                  cursor: "pointer",
                  borderRadius: "18px",
                  backgroundColor: colors.card,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                  transition: "all 0.3s ease",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onClick={() => window.open(item.url, "_blank")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.backgroundColor = colors.hover;
                  e.currentTarget.style.boxShadow =
                    "0 12px 28px rgba(0,0,0,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor = colors.card;
                  e.currentTarget.style.boxShadow =
                    "0 6px 18px rgba(0,0,0,0.15)";
                }}
              >
                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-2">
                  <img
                    src={item.icon}
                    alt={item.name}
                    style={{
                      width: "42px",
                      height: "42px",
                      objectFit: "contain",
                      marginBottom: "0.5rem",
                    }}
                  />
                  <small
                    style={{
                      fontWeight: 600,
                      color: colors.text,
                      fontSize: "0.85rem",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.name}
                  </small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MediaSocial;
