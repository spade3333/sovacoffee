import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  const colors = {
    bg: "#3E2723", // coffee dark brown
    primary: "#ffffff",
    soft: "#efebe9",
    muted: "#d7ccc8",
  };

  const iconStyle = {
    color: colors.primary,
    fontSize: "1.4rem",
    transition: "all 0.25s ease",
  };

  return (
    <footer
      style={{
        backgroundColor: colors.bg,
        color: colors.primary,
        padding: "4rem 1rem 2rem",
        fontFamily: "'Playfair Display', serif",
      }}
    >
      <Container>
        <Row className="gy-4 text-center text-md-start">
          {/* ABOUT */}
          <Col md={4}>
            <h5
              style={{
                fontWeight: 600,
                marginBottom: "0.9rem",
                letterSpacing: "0.6px",
              }}
            >
              About Us
            </h5>

            <p
              style={{
                fontSize: "0.85rem",
                color: colors.soft,
                lineHeight: "1.7",
                maxWidth: "340px",
                margin: "0 auto",
              }}
            >
              <strong>Sova Coffee</strong> menghadirkan biji kopi pilihan dengan
              proses terbaik untuk menghasilkan rasa yang seimbang, aroma
              autentik, dan kualitas yang konsisten. Cocok dinikmati setiap
              waktu, dari santai hingga produktif.
            </p>
          </Col>

          {/* CONTACT */}
          <Col md={4}>
            <h5
              style={{
                fontWeight: 600,
                marginBottom: "0.9rem",
                letterSpacing: "0.6px",
              }}
            >
              Visit & Contact
            </h5>

            <p
              style={{
                fontSize: "0.8rem",
                color: colors.soft,
                marginBottom: "0.25rem",
              }}
            >
              Jam Operasional
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: colors.muted,
                marginBottom: "1.2rem",
              }}
            >
              Setiap Hari • 08.00 – 22.00
            </p>

            {/* SOCIAL ICON */}
            <div className="d-flex justify-content-center gap-4">
              {[
                {
                  icon: "bi-tiktok",
                  url: "https://www.tiktok.com/@sovacoffee",
                },
                {
                  icon: "bi-instagram",
                  url: "https://www.instagram.com/sovacoffee",
                },
                {
                  icon: "bi-whatsapp",
                  url: "https://wa.me/628",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={iconStyle}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "translateY(-4px)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <i className={`bi ${item.icon}`}></i>
                </a>
              ))}
            </div>
          </Col>

          {/* LOCATION */}
          <Col md={4} className="text-md-end">
            <h5
              style={{
                fontWeight: 600,
                marginBottom: "0.9rem",
                letterSpacing: "0.6px",
              }}
            >
              Our Location
            </h5>

            <p
              style={{
                fontSize: "0.8rem",
                color: colors.soft,
                lineHeight: "1.6",
                marginBottom: "0.8rem",
              }}
            >
              Wonosobo, Jawa Tengah
              <br />
              Indonesia
            </p>

            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
                maxWidth: "360px",
                margin: "0 auto",
              }}
            >
              <iframe
                title="Google Maps Sova Coffee"
                src="https://www.google.com/maps?q=coffee%20shop%20wonosobo&output=embed"
                width="100%"
                height="170"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </Col>
        </Row>

        {/* DIVIDER */}
        <hr
          style={{
            borderColor: "rgba(255,255,255,0.18)",
            margin: "2.5rem 0 1.5rem",
          }}
        />

        {/* COPYRIGHT */}
        <div
          className="text-center"
          style={{
            fontSize: "0.75rem",
            color: colors.muted,
            letterSpacing: "0.4px",
          }}
        >
          © 2026 Sova Coffee • Crafted with Passion & Aroma
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
