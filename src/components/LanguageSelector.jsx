import React from 'react';
import { Form } from 'react-bootstrap';
import { languages } from '../config/languages';

const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
  return (
    <Form.Group className="mb-3">
      <Form.Label>Language</Form.Label>
      <Form.Select 
        value={selectedLanguage?.id || ''} 
        onChange={(e) => {
          const language = languages.find(lang => lang.id === parseInt(e.target.value));
          onLanguageChange(language);
        }}
      >
        {languages.map((language) => (
          <option key={language.id} value={language.id}>
            {language.name}
          </option>
        ))}
      </Form.Select>
    </Form.Group>
  );
};

export default LanguageSelector;