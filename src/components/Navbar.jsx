import { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

function Navigation() {
  const [expanded, setExpanded] = useState(false);

  // Cafe palette
  const brown = "#6F4E37";
  const brownDark = "#4E342E";
  const grayWarm = "#F5F5F3";
  const grayBorder = "#E0E0E0";

  const menus = [
    { label: "Menu", link: "#menu" },
    { label: "About", link: "#about" },
    { label: "Product", link: "#product" },
    { label: "Contact", link: "#social" }, // ke MediaSocial
  ];

  return (
    <>
      <Navbar
        expand="lg"
        fixed="top"
        expanded={expanded}
        style={{
          backgroundColor: "rgba(245,245,243,0.95)",
          backdropFilter: "blur(8px)",
          height: "56px",
          borderBottom: `1px solid ${grayBorder}`,
          zIndex: 1030,
        }}
      >
        <Container style={{ maxWidth: "1100px" }} className="position-relative">
          {/* LOGO */}
          <Navbar.Brand href="#home" onClick={() => setExpanded(false)}>
            <img
              src="/logo.png"
              alt="SOVA COFFEE"
              style={{ height: "36px", objectFit: "contain" }}
            />
          </Navbar.Brand>

          {/* BRAND CENTER (MOBILE) */}
          <div
            className="d-lg-none"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              fontWeight: 700,
              fontSize: "0.9rem",
              color: brownDark,
              letterSpacing: "2px",
              pointerEvents: "none",
            }}
          >
            SOVA COFFEE
          </div>

          {/* BRAND DESKTOP */}
          <Navbar.Brand
            href="#home"
            className="d-none d-lg-block"
            style={{
              fontWeight: 700,
              color: brownDark,
              marginLeft: "0.4rem",
              letterSpacing: "1px",
            }}
          >
            SOVA COFFEE
          </Navbar.Brand>

          {/* HAMBURGER ICON */}
          <button
            className="d-lg-none ms-auto"
            onClick={() => setExpanded(!expanded)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              fontSize: "1.9rem",
              color: brown,
            }}
            aria-label="Toggle navigation"
          >
            <i className={`bi ${expanded ? "bi-x" : "bi-list"}`}></i>
          </button>

          {/* DESKTOP MENU */}
          <Navbar.Collapse className="d-none d-lg-flex justify-content-end">
            <Nav className="gap-4">
              {menus.map((menu) => (
                <Nav.Link
                  key={menu.label}
                  href={menu.link}
                  style={{
                    color: brownDark,
                    fontWeight: 500,
                    fontSize: "0.9rem",
                  }}
                >
                  {menu.label}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* MOBILE MENU */}
      {expanded && (
        <div
          className="d-lg-none shadow-sm"
          style={{
            position: "fixed",
            top: "56px",
            width: "100%",
            backgroundColor: grayWarm,
            borderBottom: `1px solid ${grayBorder}`,
            zIndex: 1029,
          }}
        >
          <Nav className="flex-column text-center py-3 gap-2">
            {menus.map((menu) => (
              <Nav.Link
                key={menu.label}
                href={menu.link}
                onClick={() => setExpanded(false)}
                style={{
                  color: brownDark,
                  fontWeight: 500,
                  fontSize: "0.95rem",
                }}
              >
                {menu.label}
              </Nav.Link>
            ))}
          </Nav>
        </div>
      )}
    </>
  );
}

export default Navigation;
