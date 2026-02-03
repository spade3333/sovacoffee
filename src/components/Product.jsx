import { Container, Row, Col, Card, Button, Carousel } from "react-bootstrap";

// IMPORT GAMBAR MENU
import coffe1 from "../assets/images/coffe1.jpg";
import coffe2 from "../assets/images/coffe2.jpg";
import coffe3 from "../assets/images/coffe3.jpg";
import coffe4 from "../assets/images/coffe4.jpg";
import coffe5 from "../assets/images/coffe5.jpg";
import coffe6 from "../assets/images/coffe6.jpg";
import coffe7 from "../assets/images/coffe7.jpg";
import coffe8 from "../assets/images/coffe8.jpg";

function Product() {
  // MENU COFFEE
  const products = [
    { id: 1, name: "Espresso", price: "Rp 22.000", image: coffe1 },
    { id: 2, name: "Americano", price: "Rp 25.000", image: coffe2 },
    { id: 3, name: "Cappuccino", price: "Rp 28.000", image: coffe3 },
    { id: 4, name: "Caffe Latte", price: "Rp 28.000", image: coffe4 },
    { id: 5, name: "Caramel Latte", price: "Rp 30.000", image: coffe5 },
    { id: 6, name: "Mocha Latte", price: "Rp 30.000", image: coffe6 },
    { id: 7, name: "Manual Brew", price: "Rp 32.000", image: coffe7 },
    { id: 8, name: "Iced Coffee Milk", price: "Rp 26.000", image: coffe8 },
  ];

  // MOBILE: 2 ITEM / SLIDE
  const productPairs = [];
  for (let i = 0; i < products.length; i += 2) {
    productPairs.push(products.slice(i, i + 2));
  }

  const ProductCard = ({ item }) => (
    <Card
      className="h-100 text-center"
      style={{
        border: "none",
        borderRadius: "18px",
        backgroundColor: "#f5f5f3",
        boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
        overflow: "hidden",
        fontFamily: "'Playfair Display', serif",
      }}
    >
      {/* IMAGE */}
      <Card.Img
        src={item.image}
        alt={item.name}
        style={{
          height: "190px",
          objectFit: "cover",
          width: "100%",
        }}
      />

      <Card.Body style={{ padding: "0.9rem" }}>
        {/* NAME */}
        <Card.Title
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            marginBottom: "0.2rem",
            color: "#4E342E",
          }}
        >
          {item.name}
        </Card.Title>

        {/* PRICE LABEL */}
        <div
          style={{
            fontSize: "0.7rem",
            color: "#6b7280",
          }}
        >
          Harga
        </div>

        {/* PRICE */}
        <div
          style={{
            fontSize: "0.9rem",
            fontWeight: 700,
            color: "#6F4E37",
            marginBottom: "0.8rem",
          }}
        >
          {item.price}
        </div>

        {/* CTA */}
        <Button
          href="https://wa.me/6288983943409"
          size="sm"
          className="w-100 d-flex align-items-center justify-content-center gap-1"
          style={{
            fontSize: "0.75rem",
            borderRadius: "12px",
            padding: "0.45rem",
            backgroundColor: "#6F4E37",
            border: "none",
          }}
        >
          <i className="bi bi-whatsapp"></i>
          Order Sekarang
        </Button>
      </Card.Body>
    </Card>
  );

  return (
    <section
      id="product"
      style={{
        backgroundColor: "#edecea",
        paddingTop: "4.5rem",
        paddingBottom: "4.5rem",
      }}
    >
      <Container>
        <h2
          className="text-center"
          style={{
            fontWeight: 700,
            color: "#4E342E",
            marginBottom: "0.4rem",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Our Coffee Menu
        </h2>

        <p
          className="text-center"
          style={{
            fontSize: "0.85rem",
            color: "#6b7280",
            marginBottom: "2.2rem",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Freshly brewed coffee, crafted with care and passion.
        </p>

        {/* MOBILE */}
        <div className="d-md-none">
          <Carousel indicators={false} interval={3500}>
            {productPairs.map((pair, index) => (
              <Carousel.Item key={index}>
                <Row className="g-3">
                  {pair.map((item) => (
                    <Col xs={6} key={item.id}>
                      <ProductCard item={item} />
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>

        {/* DESKTOP */}
        <Row className="g-4 d-none d-md-flex">
          {products.map((item) => (
            <Col md={3} key={item.id}>
              <ProductCard item={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Product;
