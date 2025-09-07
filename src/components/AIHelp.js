import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import { GoogleGenerativeAI } from '@google/generative-ai';
import '../styles/aihelp-enhanced.css';

const AIHelp = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize Gemini AI with API key validation
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
  const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

  const predefinedQuestions = [
    "Which group should I take for medicine?",
    "What are the cutoffs for Anna University CSE?",
    "How to prepare for JEE Main?",
    "What are the career options after B.Com?",
    "Which is better: IIT or NIT?",
    "How to apply for NEET counseling?",
    "What is the salary of a software engineer?",
    "How to become a doctor after 12th?",
    "What are the top engineering colleges in India?",
    "How to prepare for UPSC after graduation?"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    // Check if API key is available
    if (!genAI) {
      setError('API key not configured. Please check your environment variables.');
      return;
    }

    setLoading(true);
    setError('');
    setAnswer('');

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `You are a career guidance counselor for Indian students. Answer the following question about education, career guidance, college admissions, or academic planning in a helpful and informative way. Keep your response concise but comprehensive. If the question is about specific cutoffs or current information, mention that the user should verify with official sources.

Question: ${question}

Please provide a helpful response:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      setAnswer(text);
    } catch (err) {
      console.error('Error calling Gemini API:', err);
      
      // More specific error handling
      if (err.message?.includes('API_KEY_INVALID') || err.message?.includes('403')) {
        setError('Invalid API key. Please check your Gemini API key configuration.');
      } else if (err.message?.includes('QUOTA_EXCEEDED')) {
        setError('API quota exceeded. Please check your Google Cloud billing or try again later.');
      } else if (err.message?.includes('BLOCKED')) {
        setError('Request was blocked. Please try rephrasing your question.');
      } else if (!navigator.onLine) {
        setError('No internet connection. Please check your network and try again.');
      } else {
        setError(`Error: ${err.message || 'Unknown error occurred. Please try again.'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePredefinedQuestion = (predefinedQuestion) => {
    setQuestion(predefinedQuestion);
  };

  return (
    <div className="aihelp-container">
      <div style={{width: '100%'}}>
        <Card className="aihelp-main-card">
          <Card.Header className="aihelp-header">
            <div className="aihelp-header-content">
              <h3 className="aihelp-title">🤖 AI Career Counselor</h3>
              <p className="aihelp-subtitle">Ask me anything about your career, education, or college admissions!</p>
            </div>
          </Card.Header>
          <Card.Body className="aihelp-body">
            <div className="container-fluid px-4">
              <div className="row">
                <div className="col-12">
                  <div className="aihelp-quick-questions">
                    <h6 className="aihelp-quick-title">💡 Quick Questions</h6>
                    <p className="aihelp-quick-subtitle">Click on any question below to ask it:</p>
                    <div className="aihelp-question-badges">
                      {predefinedQuestions.map((q, index) => (
                        <span 
                          key={index}
                          className="aihelp-question-badge"
                          onClick={() => handlePredefinedQuestion(q)}
                        >
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row justify-content-center">
                <div className="col-lg-8 col-md-10 col-12">
                  <Form onSubmit={handleSubmit} className="aihelp-form-section">
                    <Form.Group className="mb-4">
                      <Form.Label className="aihelp-form-label">Ask Your Question</Form.Label>
                      <Form.Control
                        as="textarea"
                        className="aihelp-textarea"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="e.g., Which group should I take for medicine? What are the cutoffs for Anna University CSE?"
                        required
                      />
                    </Form.Group>
                    
                    <div className="aihelp-submit-section">
                      <Button 
                        className="aihelp-submit-btn"
                        type="submit"
                        disabled={loading || !question.trim()}
                      >
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" className="aihelp-spinner" />
                            Getting Answer...
                          </>
                        ) : (
                          '🚀 Ask AI Counselor'
                        )}
                      </Button>
                    </div>
                  </Form>
                </div>
              </div>

              <div className="row justify-content-center">
                <div className="col-lg-10 col-12">
                  {error && (
                    <Alert className="aihelp-error-alert">
                      ⚠️ {error}
                    </Alert>
                  )}

                  {answer && (
                    <Card className="aihelp-response-card">
                      <Card.Header className="aihelp-response-header">
                        <h5 className="aihelp-response-title">✨ AI Counselor Response</h5>
                      </Card.Header>
                      <Card.Body className="aihelp-response-body">
                        <div className="aihelp-response-text">
                          {answer}
                        </div>
                      </Card.Body>
                    </Card>
                  )}

                  {!apiKey && (
                    <Alert className="aihelp-warning-alert">
                      <h6 className="aihelp-warning-title">⚠️ API Key Missing</h6>
                      <p>Please add your Google Gemini API key to the .env file:</p>
                      <code className="aihelp-code">REACT_APP_GEMINI_API_KEY=your_api_key_here</code>
                      <p className="mt-2">Then restart your development server.</p>
                    </Alert>
                  )}
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default AIHelp;

