import { Container, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Get In Touch</h2>

      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Enter name" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={3} />
        </Form.Group>

        <Button variant="primary">Send</Button>
      </Form>
    </Container>
  );
}

export default Contact;
