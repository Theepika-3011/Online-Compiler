import React from 'react';
import { Card, Alert, Spinner } from 'react-bootstrap';

const Output = ({ output, loading, error }) => {
  return (
    <Card className="mt-3">
      <Card.Header>Output</Card.Header>
      <Card.Body>
        {loading && (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2">Executing code...</p>
          </div>
        )}
        
        {error && (
          <Alert variant="danger">
            <Alert.Heading>Error</Alert.Heading>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{error}</pre>
          </Alert>
        )}
        
        {!loading && !error && output && (
          <pre style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '10px', 
            borderRadius: '4px',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all'
          }}>
            {output}
          </pre>
        )}
        
        {!loading && !error && !output && (
          <p className="text-muted text-center">Run your code to see output</p>
        )}
      </Card.Body>
    </Card>
  );
};

export default Output;