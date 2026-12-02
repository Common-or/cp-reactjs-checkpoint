import { Fragment } from 'react';
import { Navbar, Nav, Container, Card, Button, Row, Col } from 'react-bootstrap';

const cards = [
  {
    title: 'React',
    text: 'A JavaScript library for building user interfaces from reusable components.',
    button: 'Learn React',
    link: 'https://react.dev/',
  },
  {
    title: 'Bootstrap',
    text: 'The most popular front-end framework for responsive, mobile-first websites.',
    button: 'Learn Bootstrap',
    link: 'https://getbootstrap.com/',
  },
  {
    title: 'React-Bootstrap',
    text: 'Bootstrap components rebuilt as true React components, with no jQuery.',
    button: 'Learn React-Bootstrap',
    link: 'https://react-bootstrap.github.io/',
  },
];

function App() {
  return (
    <Fragment>
      <div className="App">
        <Navbar bg="dark" data-bs-theme="dark" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand href="#home">React Checkpoint</Navbar.Brand>
            <Navbar.Toggle aria-controls="main-nav" />
            <Navbar.Collapse id="main-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#cards">Cards</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="py-5">
          <h1 className="text-center mb-3">My First React App</h1>
          <p className="text-center text-muted mb-5">
            Built with create-react-app, react-bootstrap, and a React fragment.
          </p>

          <Row id="cards" className="g-4">
            {cards.map((card) => (
              <Col key={card.title} md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{card.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{card.text}</Card.Text>
                    <Button
                      variant="primary"
                      href={card.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {card.button}
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </Fragment>
  );
}

export default App;
