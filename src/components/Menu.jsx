import { Container, Row, Col } from "react-bootstrap";

function Menu() {
  const menus = [
    { name: "Espresso", price: "Rp 18k" },
    { name: "Americano", price: "Rp 20k" },
    { name: "Cappuccino", price: "Rp 25k" },
    { name: "Cafe Latte", price: "Rp 25k" },
    { name: "Caramel Latte", price: "Rp 28k" },
    { name: "Brown Sugar Coffee", price: "Rp 28k" },
    { name: "Matcha Latte", price: "Rp 26k" },
    { name: "Chocolate", price: "Rp 24k" },
  ];

  return (
    <section
      id="menu"
      style={{
        backgroundColor: "#F5F5F3",
        padding: "4rem 1rem", // padding aman mobile
        fontFamily: "'Playfair Display', serif",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6}>
            {/* TITLE */}
            <h2
              className="text-center"
              style={{
                fontWeight: 700,
                letterSpacing: "1px",
                color: "#4E342E",
                marginBottom: "0.5rem",
                fontSize: "1.6rem",
              }}
            >
              COFFEE MENU
            </h2>

            {/* DIVIDER */}
            <div
              style={{
                width: "100px",
                height: "1px",
                backgroundColor: "#BCAAA4",
                margin: "0 auto 2.2rem auto",
              }}
            />

            {/* MENU LIST */}
            <div>
              {menus.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "0.55rem 0",
                    borderBottom: "1px dashed #D7CCC8",
                  }}
                >
                  {/* NAME */}
                  <span
                    style={{
                      fontSize: "0.95rem",
                      color: "#4E342E",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.name}
                  </span>

                  {/* DOT LINE */}
                  <span
                    style={{
                      flex: 1,
                      borderBottom: "1px dotted #BCAAA4",
                      margin: "0 0.5rem",
                      transform: "translateY(-2px)",
                    }}
                  />

                  {/* PRICE */}
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "#6F4E37",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Menu;
