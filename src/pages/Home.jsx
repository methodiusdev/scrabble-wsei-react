import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="text-center">
      <h1 className="mb-4">Witaj w Projekcie Scrabble!</h1>
      
      <Card className="mx-auto" style={{ maxWidth: '600px' }}>
        <Card.Body>
          <Card.Title>Komponent Planszy Scrabble</Card.Title>
          <Card.Text>
            Projekt wykorzystujący zaawansowane techniki React.
          </Card.Text>
          <Button as={Link} to="/scrabble" variant="primary">
            Zobacz Planszę Scrabble
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Home;
