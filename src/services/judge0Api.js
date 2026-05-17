import axios from 'axios';

const API_URL = 'https://judge0-ce.p.rapidapi.com';
const API_KEY = 'your-rapidapi-key'; // Replace with your RapidAPI key

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'content-type': 'application/json',
    'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
    'X-RapidAPI-Key': API_KEY
  }
});

export const createSubmission = async (code, languageId, stdin = '') => {
  try {
    const response = await apiClient.post('/submissions', {
      source_code: code,
      language_id: languageId,
      stdin: stdin,
      redirect_stderr_to_stdout: true
    });
    return response.data.token;
  } catch (error) {
    console.error('Error creating submission:', error);
    throw error;
  }
};

export const getSubmissionResult = async (token) => {
  try {
    const response = await apiClient.get(`/submissions/${token}`);
    return response.data;
  } catch (error) {
    console.error('Error getting submission result:', error);
    throw error;
  }
};

export const executeCode = async (code, languageId, stdin = '') => {
  try {
    const token = await createSubmission(code, languageId, stdin);
    
    // Poll for result
    let result;
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      result = await getSubmissionResult(token);
      
      if (result.status && result.status.id > 2) {
        break;
      }
      attempts++;
    }
    
    return result;
  } catch (error) {
    console.error('Error executing code:', error);
    throw error;
  }
};