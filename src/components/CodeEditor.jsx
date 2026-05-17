import React from 'react';
import { Form } from 'react-bootstrap';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const CodeEditor = ({ code, language, onChange, readOnly = false }) => {
  return (
    <div className="code-editor-container">
      {!readOnly ? (
        <Form.Control
          as="textarea"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          style={{ 
            minHeight: '400px', 
            fontFamily: 'monospace',
            fontSize: '14px'
          }}
        />
      ) : (
        <SyntaxHighlighter
          language={language?.extension || 'text'}
          style={vs2015}
          customStyle={{
            minHeight: '400px',
            borderRadius: '4px',
            margin: 0
          }}
        >
          {code}
        </SyntaxHighlighter>
      )}
    </div>
  );
};

export default CodeEditor;