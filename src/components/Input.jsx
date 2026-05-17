import React from 'react';
import { Form, Card } from 'react-bootstrap';

const Input = ({ value, onChange }) => {
  return (
    <Card className="mt-3">
      <Card.Header>Input (stdin)</Card.Header>
      <Card.Body>
        <Form.Control
          as="textarea"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter input for your program..."
        />
      </Card.Body>
    </Card>
  );
};

export default Input;