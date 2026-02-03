import { Container, Row, Col, Button } from "react-bootstrap";
import herocoffee from "../assets/images/herocoffe.jpg";
import logo from "../assets/images/logo.png";

function Hero() {
  const fontStyle = { fontFamily: "'Playfair Display', serif" };

  // Cafe color palette
  const brownDark = "#4E342E";
  const brown = "#6F4E37";
  const graySoft = "#EDEDED";

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: `url(${herocoffee}) center/cover no-repeat`,
        position: "relative",
        display: "flex",
        alignItems: "center",
        color: "#ffffff",
      }}
    >
      {/* OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(78,52,46,0.75), rgba(78,52,46,0.75))",
          zIndex: 1,
        }}
      />

      <Container
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "5rem",
          paddingBottom: "5rem",
          ...fontStyle,
        }}
      >
        <Row className="align-items-center" style={{ minHeight: "380px" }}>
          {/* TEXT CONTENT */}
          <Col
            md={6}
            className="
              d-flex
              flex-column
              justify-content-center
              align-items-center
              align-items-md-start
              text-center
              text-md-start
            "
          >
            <span
              style={{
                fontSize: "0.75rem",
                letterSpacing: "2px",
                color: graySoft,
                marginBottom: "0.6rem",
              }}
            >
              SPECIALTY COFFEE SHOP
            </span>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: "1.25",
                marginBottom: "1rem",
              }}
            >
              Slow Brew
              <br />
              Good Coffee Mood
            </h1>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: "1.75",
                color: "#f5f5f5",
                maxWidth: "460px",
              }}
            >
              SOVA COFFEE menghadirkan kopi pilihan dengan cita rasa seimbang,
              diseduh dengan penuh perhatian untuk menemani setiap momen
              santaimu.
            </p>
          </Col>

          {/* LOGO SIGNATURE */}
          <Col
            md={6}
            className="
              d-flex
              align-items-center
              justify-content-center
              mt-4
              mt-md-0
            "
          >
            <div
              style={{
                padding: "2rem 2.2rem",
                borderRadius: "28px",
                background: "rgba(245,245,243,0.88)",
                backdropFilter: "blur(6px)",
                boxShadow: "0 24px 50px rgba(0,0,0,0.35)",
                textAlign: "center",
                maxWidth: "280px",
              }}
            >
              <img
                src={logo}
                alt="SOVA COFFEE"
                style={{
                  width: "96px",
                  height: "96px",
                  objectFit: "contain",
                  marginBottom: "0.8rem",
                }}
              />

              <div
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  letterSpacing: "2.5px",
                  color: brownDark,
                }}
              >
                SOVA COFFEE
              </div>

              <div
                style={{
                  fontSize: "0.72rem",
                  marginTop: "0.3rem",
                  color: brown,
                  letterSpacing: "1.4px",
                  textTransform: "uppercase",
                }}
              >
                Slow Brew • Good Vibes
              </div>
            </div>
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center mt-4">
          <Button
            href="https://wa.me/6288983943409"
            className="d-inline-flex align-items-center gap-2 px-4 py-2"
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: "14px",
              backgroundColor: "#f5f5f3",
              color: brownDark,
              border: "none",
            }}
          >
            <i className="bi bi-whatsapp fs-5"></i>
            Order & Reservation
          </Button>

          <p
            style={{
              fontSize: "0.8rem",
              marginTop: "0.9rem",
              color: graySoft,
            }}
          >
            Fresh beans • Manual brew • Open daily 08.00 – 22.00
          </p>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
