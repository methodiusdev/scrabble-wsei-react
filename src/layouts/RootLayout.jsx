import { Container, Navbar, Nav } from 'react-bootstrap';
import { Outlet, NavLink } from 'react-router-dom';

function RootLayout() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand>WSEI - Frameworki</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/scrabble">Scrabble</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <Outlet />
      </Container>

      <footer className="text-center mt-5 mb-3 text-muted">
        <small>© 2025 Projekt Scrabble - Kyrylo Zhulin </small>
      </footer>
    </>
  );
}

export default RootLayout;
