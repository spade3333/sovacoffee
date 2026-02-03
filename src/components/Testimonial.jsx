import { Container, Row, Col, Card, Carousel } from "react-bootstrap";

function Testimonial() {
  const testimonials = [
    {
      text: "Kopinya enak dan seimbang, aromanya keluar banget. Tempatnya juga nyaman buat santai maupun kerja.",
      name: "Coffee Lover",
    },
    {
      text: "Latte favorit saya selalu konsisten rasanya. Baristanya ramah dan suasananya bikin betah.",
      name: "Regular Customer",
    },
    {
      text: "Sova Coffee jadi tempat nongkrong favorit. Kopi berkualitas dengan harga yang masih ramah.",
      name: "Local Visitor",
    },
  ];

  const colors = {
    primary: "#4E342E", // coklat gelap
    accent: "#6F4E37", // coffee brown
    text: "#374151",
    muted: "#6b7280",
    bg: "#F5F5F3", // abu hangat
  };

  const cardStyle = {
    border: "none",
    borderRadius: "22px",
    backgroundColor: "#ffffff",
    boxShadow: "0 16px 42px rgba(0, 0, 0, 0.14)",
    padding: "2.4rem 2.1rem",
    height: "100%",
  };

  return (
    <section
      id="testimonial"
      style={{
        backgroundColor: colors.bg,
        padding: "5.5rem 0",
        fontFamily: "'Playfair Display', serif",
      }}
    >
      <Container>
        {/* TITLE */}
        <h2
          className="text-center"
          style={{
            fontWeight: 700,
            color: colors.primary,
            marginBottom: "0.6rem",
            letterSpacing: "0.8px",
          }}
        >
          Customer Reviews
        </h2>

        {/* SUBTITLE */}
        <p
          className="text-center"
          style={{
            fontSize: "0.95rem",
            color: colors.muted,
            maxWidth: "560px",
            margin: "0 auto 3.5rem auto",
            lineHeight: "1.7",
          }}
        >
          Cerita dari para pelanggan yang menikmati kopi dan suasana hangat di
          Sova Coffee.
        </p>

        {/* ===== MOBILE (CAROUSEL) ===== */}
        <div className="d-md-none">
          <Carousel indicators={false} interval={4500}>
            {testimonials.map((item, index) => (
              <Carousel.Item key={index}>
                <Card style={cardStyle}>
                  <div
                    style={{
                      fontSize: "1.8rem",
                      color: colors.accent,
                      marginBottom: "1.2rem",
                    }}
                  >
                    <i className="bi bi-quote"></i>
                  </div>

                  <Card.Text
                    style={{
                      fontSize: "0.95rem",
                      lineHeight: "1.75",
                      color: colors.text,
                      marginBottom: "1.6rem",
                    }}
                  >
                    “{item.text}”
                  </Card.Text>

                  <small
                    style={{
                      fontSize: "0.82rem",
                      color: colors.muted,
                      fontWeight: 500,
                    }}
                  >
                    — {item.name}
                  </small>
                </Card>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>

        {/* ===== DESKTOP (GRID) ===== */}
        <Row className="g-4 d-none d-md-flex">
          {testimonials.map((item, index) => (
            <Col md={4} key={index}>
              <Card style={cardStyle}>
                <div
                  style={{
                    fontSize: "1.8rem",
                    color: colors.accent,
                    marginBottom: "1.2rem",
                  }}
                >
                  <i className="bi bi-quote"></i>
                </div>

                <Card.Text
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: "1.75",
                    color: colors.text,
                    marginBottom: "1.6rem",
                  }}
                >
                  “{item.text}”
                </Card.Text>

                <small
                  style={{
                    fontSize: "0.82rem",
                    color: colors.muted,
                    fontWeight: 500,
                  }}
                >
                  — {item.name}
                </small>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Testimonial;
