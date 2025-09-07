import React, { useState } from 'react';
import { Container, Card, Button, Form, ProgressBar, Alert } from 'react-bootstrap';

const InterestQuiz = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What type of activities do you enjoy most?",
      options: [
        { text: "Conducting experiments and solving problems", category: "science" },
        { text: "Working with numbers and calculations", category: "commerce" },
        { text: "Creating art, music, or writing", category: "arts" },
        { text: "Working with plants, animals, or nature", category: "agriculture" },
        { text: "Building and designing things", category: "engineering" }
      ]
    },
    {
      id: 2,
      question: "Which subject interests you the most?",
      options: [
        { text: "Physics and Chemistry", category: "science" },
        { text: "Mathematics and Economics", category: "commerce" },
        { text: "Literature and History", category: "arts" },
        { text: "Biology and Environmental Science", category: "agriculture" },
        { text: "Computer Science and Technology", category: "engineering" }
      ]
    },
    {
      id: 3,
      question: "What career path appeals to you?",
      options: [
        { text: "Doctor, Scientist, or Researcher", category: "science" },
        { text: "Business Manager, Accountant, or Banker", category: "commerce" },
        { text: "Artist, Writer, or Teacher", category: "arts" },
        { text: "Agricultural Scientist or Veterinarian", category: "agriculture" },
        { text: "Engineer, Software Developer, or Architect", category: "engineering" }
      ]
    },
    {
      id: 4,
      question: "How do you prefer to work?",
      options: [
        { text: "In a laboratory or research setting", category: "science" },
        { text: "In an office with data and reports", category: "commerce" },
        { text: "In a creative environment", category: "arts" },
        { text: "Outdoors or in natural settings", category: "agriculture" },
        { text: "With technology and innovation", category: "engineering" }
      ]
    },
    {
      id: 5,
      question: "What motivates you most?",
      options: [
        { text: "Discovering new knowledge", category: "science" },
        { text: "Financial success and stability", category: "commerce" },
        { text: "Creative expression and impact", category: "arts" },
        { text: "Environmental conservation", category: "agriculture" },
        { text: "Problem-solving and innovation", category: "engineering" }
      ]
    }
  ];

  const handleAnswer = (questionId, category) => {
    setAnswers({ ...answers, [questionId]: category });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const categoryCounts = {};
    
    Object.values(answers).forEach(category => {
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    const sortedCategories = Object.entries(categoryCounts)
      .sort(([,a], [,b]) => b - a)
      .map(([category]) => category);

    const recommendations = {
      science: {
        primary: "Science Group (PCM/B)",
        secondary: "Biology-Mathematics or Computer Science",
        description: "Perfect for careers in Medicine, Engineering, Pure Sciences, and Research",
        roadmap: [
          "Class 11: Choose Science Group (PCM or PCB)",
          "Class 12: Focus on competitive exam preparation",
          "After 12th: JEE/NEET for Engineering/Medicine or direct admission to science courses"
        ]
      },
      commerce: {
        primary: "Commerce Group",
        secondary: "Commerce with Mathematics or Computer Science",
        description: "Ideal for careers in Business, Finance, Economics, and Management",
        roadmap: [
          "Class 11: Choose Commerce Group",
          "Class 12: Prepare for CA Foundation or other commerce entrance exams",
          "After 12th: B.Com, BBA, CA, or direct entry to business programs"
        ]
      },
      arts: {
        primary: "Arts/Humanities Group",
        secondary: "Arts with Psychology or Political Science",
        description: "Great for careers in Literature, History, Psychology, Law, and Social Sciences",
        roadmap: [
          "Class 11: Choose Arts/Humanities Group",
          "Class 12: Focus on language skills and general knowledge",
          "After 12th: BA, B.Ed, Law, or competitive exams for government jobs"
        ]
      },
      agriculture: {
        primary: "Agriculture Group",
        secondary: "Biology with Agriculture or Environmental Science",
        description: "Excellent for careers in Agriculture, Veterinary Science, and Environmental Studies",
        roadmap: [
          "Class 11: Choose Biology with Agriculture or Environmental Science",
          "Class 12: Prepare for ICAR entrance exams",
          "After 12th: B.Sc Agriculture, Veterinary Science, or Environmental Science"
        ]
      },
      engineering: {
        primary: "Science Group (PCM)",
        secondary: "Physics-Chemistry-Mathematics with Computer Science",
        description: "Perfect for careers in Engineering, Technology, and Computer Science",
        roadmap: [
          "Class 11: Choose Science Group with PCM",
          "Class 12: Focus on JEE preparation and board exams",
          "After 12th: JEE for IITs/NITs or direct admission to engineering colleges"
        ]
      }
    };

    const topCategory = sortedCategories[0] || 'science';
    const result = recommendations[topCategory];
    
    setShowResults(true);
    onComplete({
      topCategory,
      categoryCounts,
      recommendation: result
    });
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResults) {
    return (
      <Container className="py-4">
        <Card className="shadow">
          <Card.Header className="bg-primary text-white">
            <h3>Your Career Recommendation</h3>
          </Card.Header>
          <Card.Body>
            <Alert variant="success">
              <h4>Recommended Group: {answers.recommendation?.primary}</h4>
              <p className="mb-0">{answers.recommendation?.description}</p>
            </Alert>
            
            <h5>Alternative Options:</h5>
            <p>{answers.recommendation?.secondary}</p>
            
            <h5>Your Roadmap:</h5>
            <ul>
              {answers.recommendation?.roadmap.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
            
            <Button 
              variant="primary" 
              onClick={() => {
                setShowResults(false);
                setCurrentQuestion(0);
                setAnswers({});
              }}
            >
              Retake Quiz
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Card className="shadow">
        <Card.Header className="bg-primary text-white">
          <h3>Interest Assessment Quiz</h3>
          <ProgressBar now={progress} label={`${Math.round(progress)}%`} />
        </Card.Header>
        <Card.Body>
          <h4>Question {currentQuestion + 1} of {questions.length}</h4>
          <h5 className="mb-4">{questions[currentQuestion].question}</h5>
          
          <Form>
            {questions[currentQuestion].options.map((option, index) => (
              <Form.Check
                key={index}
                type="radio"
                id={`question-${currentQuestion}-option-${index}`}
                name={`question-${currentQuestion}`}
                label={option.text}
                checked={answers[questions[currentQuestion].id] === option.category}
                onChange={() => handleAnswer(questions[currentQuestion].id, option.category)}
                className="mb-3"
              />
            ))}
          </Form>
          
          <div className="d-flex justify-content-between mt-4">
            <Button 
              variant="secondary" 
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button 
              variant="primary" 
              onClick={nextQuestion}
              disabled={!answers[questions[currentQuestion].id]}
            >
              {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default InterestQuiz;

