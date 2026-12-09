import { useContext } from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { ThemeContext } from '../ThemeContext'

const MyNav = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  return (
    <Navbar expand="md" bg="dark" data-bs-theme="dark" className="mb-3">
      <Container>
        <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Browse</Nav.Link>
          </Nav>
          <Button variant="outline-light" size="sm" onClick={toggleTheme}>
            {theme === 'light' ? 'Tema scuro' : 'Tema chiaro'}
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav
