import React, { useState } from 'react';
import { Container, Card, Button, Row, Col, Alert, Tab, Tabs } from 'react-bootstrap';
import InterestQuiz from '../components/InterestQuiz';
import CourseEligibility from '../components/CourseEligibility';
import Class12Decision from '../components/Class12Decision';
import CourseOpportunities from '../components/CourseOpportunities';
import AIHelp from '../components/AIHelp';
import '../styles/dashboard-enhanced.css';

const StudentDashboard = () => {
  const [studentClass, setStudentClass] = useState('');
  const [showComponents, setShowComponents] = useState(false);

  const handleClassSelection = (selectedClass) => {
    setStudentClass(selectedClass);
    setShowComponents(true);
  };

  const resetSelection = () => {
    setStudentClass('');
    setShowComponents(false);
  };

  if (showComponents) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              <h2 className="mb-0">Career Advisor - Class {studentClass}</h2>
              <Button className="dashboard-back-btn" onClick={resetSelection}>
                Change Class
              </Button>
            </div>
          </Container>
        </div>
        
        <Container>
          <Tabs defaultActiveKey="main" className="dashboard-tabs">
          <Tab eventKey="main" title="Main Features">
            {studentClass === '10' && (
              <div>
                <Alert className="dashboard-alert">
                  <h5>Welcome Class 10 Students!</h5>
                  <p>Take our interest assessment quiz to discover the best group for Class 11 and get a personalized roadmap for your academic journey.</p>
                </Alert>
                <InterestQuiz onComplete={(result) => {
                  console.log('Quiz completed:', result);
                }} />
              </div>
            )}

            {studentClass === 'graduate' && (
              <div>
                <Alert className="dashboard-alert">
                  <h5>Welcome Graduates!</h5>
                  <p>Explore eligibility criteria for different courses and career paths based on your Class 12 stream. Plan your higher education journey effectively.</p>
                </Alert>
                <CourseEligibility />
              </div>
            )}

            {studentClass === '12' && (
              <div>
                <Alert className="dashboard-alert">
                  <h5>Welcome Class 12 Students!</h5>
                  <p>Get personalized recommendations for counseling vs management quota based on your marks, interests, and preferences.</p>
                </Alert>
                <Class12Decision />
              </div>
            )}
          </Tab>

          <Tab eventKey="opportunities" title="Career Opportunities">
            <CourseOpportunities />
          </Tab>

          <Tab eventKey="help" title="AI Help">
            <AIHelp />
          </Tab>
          </Tabs>
        </Container>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero-section">
        <div className="dashboard-hero-content">
          <Container>
            <h1 className="dashboard-title">Career Advisor</h1>
            <p className="dashboard-subtitle">Your personalized guide to academic and career success</p>
          </Container>
        </div>
      </div>

      <div className="dashboard-main-content">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <Card className="dashboard-selection-card">
                <Card.Header className="dashboard-selection-header">
                  <h3 className="dashboard-selection-title">Select Your Class</h3>
                  <p className="dashboard-selection-subtitle">Choose your current class to get personalized guidance</p>
                </Card.Header>
                <Card.Body className="dashboard-class-cards">
                <Row>
                  <Col lg={4} className="mb-4">
                    <Card 
                      className="dashboard-class-card"
                      onClick={() => handleClassSelection('10')}
                    >
                      <Card.Body className="dashboard-class-card-body">
                        <div className="dashboard-class-icon">🎯</div>
                        <h4 className="dashboard-class-title">Class 10</h4>
                        <p className="dashboard-class-description">
                          Take interest assessment quiz and get recommendations for Class 11 group selection
                        </p>
                        <ul className="dashboard-class-features">
                          <li>Interest Assessment Quiz</li>
                          <li>Group Recommendations</li>
                          <li>Academic Roadmap</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={4} className="mb-4">
                    <Card 
                      className="dashboard-class-card"
                      onClick={() => handleClassSelection('graduate')}
                    >
                      <Card.Body className="dashboard-class-card-body">
                        <div className="dashboard-class-icon">📚</div>
                        <h4 className="dashboard-class-title">Graduate/12th Pass</h4>
                        <p className="dashboard-class-description">
                          Explore eligibility criteria for higher education courses based on your Class 12 stream
                        </p>
                        <ul className="dashboard-class-features">
                          <li>Course Eligibility</li>
                          <li>Cutoff Information</li>
                          <li>College Options</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={4} className="mb-4">
                    <Card 
                      className="dashboard-class-card"
                      onClick={() => handleClassSelection('12')}
                    >
                      <Card.Body className="dashboard-class-card-body">
                        <div className="dashboard-class-icon">🎓</div>
                        <h4 className="dashboard-class-title">Class 12</h4>
                        <p className="dashboard-class-description">
                          Get recommendations for counseling vs management quota based on your marks and preferences
                        </p>
                        <ul className="dashboard-class-features">
                          <li>Counseling vs Management</li>
                          <li>College Recommendations</li>
                          <li>Admission Guidance</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="dashboard-features-section">
        <Container>
          <Row>
            <Col lg={4}>
              <Card className="dashboard-feature-card">
                <Card.Body className="dashboard-feature-card-body">
                  <div className="dashboard-feature-icon">🎯</div>
                  <h5 className="dashboard-feature-title">Personalized Guidance</h5>
                  <p className="dashboard-feature-description">Get customized recommendations based on your interests, marks, and preferences.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="dashboard-feature-card">
                <Card.Body className="dashboard-feature-card-body">
                  <div className="dashboard-feature-icon">📊</div>
                  <h5 className="dashboard-feature-title">Comprehensive Data</h5>
                  <p className="dashboard-feature-description">Access detailed information about colleges, courses, cutoffs, and career opportunities.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="dashboard-feature-card">
                <Card.Body className="dashboard-feature-card-body">
                  <div className="dashboard-feature-icon">🤖</div>
                  <h5 className="dashboard-feature-title">AI-Powered Help</h5>
                  <p className="dashboard-feature-description">Get instant answers to your career and education questions with our AI counselor.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default StudentDashboard;

