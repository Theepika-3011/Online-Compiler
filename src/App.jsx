import React, { useState } from 'react';
import { Container, Row, Col, Button, Alert } from 'react-bootstrap';
import { languages } from './config/languages';
import { executeCode } from './services/judge0Api';
import LanguageSelector from './components/LanguageSelector';
import CodeEditor from './components/CodeEditor';
import Input from './components/Input';
import Output from './components/Output';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [code, setCode] = useState(languages[0].template);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    setCode(language.template);
    setOutput('');
    setError('');
  };

  const handleRunCode = async () => {
    setLoading(true);
    setError('');
    setOutput('');
    
    try {
      const result = await executeCode(code, selectedLanguage.id, input);
      
      if (result.stdout) {
        setOutput(result.stdout);
      } else if (result.stderr) {
        setError(result.stderr);
      } else if (result.compile_output) {
        setError(result.compile_output);
      } else if (result.message) {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to execute code. Please check your API key and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearOutput = () => {
    setOutput('');
    setError('');
  };

  return (
    <Container fluid className="py-4">
      <h1 className="text-center mb-4">Online Compiler</h1>
      
      <Row>
        <Col md={12}>
          <LanguageSelector 
            selectedLanguage={selectedLanguage}
            onLanguageChange={handleLanguageChange}
          />
        </Col>
      </Row>
      
      <Row>
        <Col md={8}>
          <CodeEditor 
            code={code}
            language={selectedLanguage}
            onChange={setCode}
          />
        </Col>
        <Col md={4}>
          <div className="d-grid gap-2">
            <Button 
              variant="success" 
              onClick={handleRunCode}
              disabled={loading}
              size="lg"
            >
              {loading ? 'Running...' : 'Run Code'}
            </Button>
            <Button 
              variant="secondary" 
              onClick={handleClearOutput}
              disabled={loading}
            >
              Clear Output
            </Button>
          </div>
          
          <Input 
            value={input}
            onChange={setInput}
          />
        </Col>
      </Row>
      
      <Row>
        <Col md={12}>
          <Output 
            output={output}
            loading={loading}
            error={error}
          />
        </Col>
      </Row>
      
      <Row className="mt-3">
        <Col md={12}>
          <Alert variant="info">
            <small>
              <strong>Note:</strong> You need to replace the API_KEY in src/services/judge0Api.js with your RapidAPI key.
              Get your free key from <a href="https://rapidapi.com/judge0-official/api/judge0-ce/" target="_blank" rel="noopener noreferrer">RapidAPI</a>.
            </small>
          </Alert>
        </Col>
      </Row>
    </Container>
  );
}

export default App;