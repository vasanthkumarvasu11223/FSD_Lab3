import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">My Recent Work</h2>

      <Row>
        {[1,2,3].map((item) => (
          <Col key={item} lg={4} md={6} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/300"
              />
              <Card.Body>
                <Card.Title>Project {item}</Card.Title>
                <Card.Text>
                  Short description of project.
                </Card.Text>
                <Button variant="primary" size="sm">
                  View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Projects;
