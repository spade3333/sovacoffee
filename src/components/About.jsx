import { Container, Row, Col } from "react-bootstrap";

function About() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: "#edecea", // abu hangat
        paddingTop: "4.5rem",
        paddingBottom: "4.5rem",
        color: "#4E342E", // coklat tua
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <div
              className="text-center"
              style={{
                backgroundColor: "#f5f5f3",
                padding: "2.8rem 2rem",
                borderRadius: "22px",
                boxShadow: "0 16px 38px rgba(0, 0, 0, 0.12)",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              {/* TITLE */}
              <h2
                style={{
                  fontWeight: 700,
                  marginBottom: "0.4rem",
                  color: "#4E342E",
                }}
              >
                About SOVA COFFEE
              </h2>

              {/* SUBTITLE */}
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#6F4E37",
                  marginBottom: "1.6rem",
                  letterSpacing: "1px",
                }}
              >
                Slow brew, crafted with passion
              </p>

              {/* MAIN TEXT */}
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: "1.75",
                  color: "#374151",
                  marginBottom: "1.6rem",
                }}
              >
                <strong>SOVA COFFEE</strong> adalah coffee shop yang
                menghadirkan kopi pilihan dari biji terbaik, diseduh dengan
                penuh perhatian untuk menghasilkan rasa yang seimbang dan
                konsisten di setiap cangkir.
              </p>

              {/* DIVIDER */}
              <div
                style={{
                  width: "48px",
                  height: "3px",
                  backgroundColor: "#6F4E37",
                  margin: "0 auto 1.6rem auto",
                  borderRadius: "2px",
                }}
              />

              {/* CLOSING TEXT */}
              <p
                style={{
                  fontSize: "0.9rem",
                  lineHeight: "1.7",
                  color: "#4b5563",
                  marginBottom: 0,
                }}
              >
                Kami percaya bahwa kopi bukan sekadar minuman, tetapi bagian
                dari momen berharga. Dengan suasana yang hangat, pelayanan
                ramah, dan kualitas rasa yang terjaga, SOVA COFFEE siap menemani
                hari-harimu.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
