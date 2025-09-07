import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Table, Badge, Row, Col } from 'react-bootstrap';

const Class12Decision = () => {
  const [formData, setFormData] = useState({
    marks: '',
    cutoff: '',
    interests: '',
    budget: '',
    location: ''
  });
  const [showResults, setShowResults] = useState(false);
  const [decision, setDecision] = useState(null);

  const collegeData = {
    counseling: [
      {
        name: 'Indian Institute of Technology (IIT) Delhi',
        location: 'Delhi',
        type: 'Government',
        courses: ['Computer Science', 'Mechanical', 'Electrical', 'Civil'],
        cutoff: '95-98%',
        website: 'https://www.iitd.ac.in',
        contact: '011-2659-7135'
      },
      {
        name: 'National Institute of Technology (NIT) Trichy',
        location: 'Tamil Nadu',
        type: 'Government',
        courses: ['Computer Science', 'Electronics', 'Mechanical', 'Chemical'],
        cutoff: '85-92%',
        website: 'https://www.nitt.edu',
        contact: '0431-250-3000'
      },
      {
        name: 'Delhi University',
        location: 'Delhi',
        type: 'Government',
        courses: ['B.Tech', 'B.Sc', 'B.Com', 'B.A'],
        cutoff: '80-95%',
        website: 'https://www.du.ac.in',
        contact: '011-2766-6700'
      },
      {
        name: 'Anna University',
        location: 'Tamil Nadu',
        type: 'Government',
        courses: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'],
        cutoff: '85-95%',
        website: 'https://www.annauniv.edu',
        contact: '044-2235-7080'
      },
      {
        name: 'Jadavpur University',
        location: 'West Bengal',
        type: 'Government',
        courses: ['Engineering', 'Science', 'Arts', 'Commerce'],
        cutoff: '80-90%',
        website: 'https://www.jaduniv.edu.in',
        contact: '033-2414-6666'
      }
    ],
    management: [
      {
        name: 'VIT University',
        location: 'Tamil Nadu',
        type: 'Private',
        courses: ['Computer Science', 'Electronics', 'Mechanical', 'Biotechnology'],
        cutoff: '70-85%',
        website: 'https://www.vit.ac.in',
        contact: '0416-220-2125',
        fees: '₹2.5-3.5 Lakhs/year'
      },
      {
        name: 'BITS Pilani',
        location: 'Rajasthan',
        type: 'Private',
        courses: ['Computer Science', 'Electronics', 'Mechanical', 'Chemical'],
        cutoff: '85-95%',
        website: 'https://www.bits-pilani.ac.in',
        contact: '01596-242-205',
        fees: '₹4-5 Lakhs/year'
      },
      {
        name: 'Manipal Institute of Technology',
        location: 'Karnataka',
        type: 'Private',
        courses: ['Computer Science', 'Electronics', 'Mechanical', 'Aerospace'],
        cutoff: '75-90%',
        website: 'https://manipal.edu',
        contact: '0820-292-2400',
        fees: '₹3-4 Lakhs/year'
      },
      {
        name: 'SRM Institute of Science and Technology',
        location: 'Tamil Nadu',
        type: 'Private',
        courses: ['Computer Science', 'Electronics', 'Mechanical', 'Biotechnology'],
        cutoff: '70-85%',
        website: 'https://www.srmist.edu.in',
        contact: '044-2741-7000',
        fees: '₹2-3 Lakhs/year'
      },
      {
        name: 'Amity University',
        location: 'Multiple Locations',
        type: 'Private',
        courses: ['Engineering', 'Management', 'Arts', 'Science'],
        cutoff: '60-80%',
        website: 'https://www.amity.edu',
        contact: '0120-439-2000',
        fees: '₹2-4 Lakhs/year'
      }
    ]
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const makeDecision = () => {
    const marks = parseFloat(formData.marks);
    const cutoff = parseFloat(formData.cutoff);
    
    let recommendation = '';
    let reason = '';
    
    if (marks >= 90 && cutoff >= 90) {
      recommendation = 'counseling';
      reason = 'Your marks are excellent for top government colleges through counseling. You have a high chance of getting admission to prestigious institutions.';
    } else if (marks >= 80 && cutoff >= 80) {
      recommendation = 'counseling';
      reason = 'Your marks are good for government colleges. You can try counseling first, and if needed, consider management quota as backup.';
    } else if (marks >= 70) {
      recommendation = 'both';
      reason = 'You can try both counseling and management quota. Apply for counseling for government colleges and also explore private colleges through management quota.';
    } else {
      recommendation = 'management';
      reason = 'Consider private colleges through management quota. Many good private institutions offer quality education with lower cutoff requirements.';
    }

    setDecision({
      recommendation,
      reason,
      marks,
      cutoff
    });
    setShowResults(true);
  };

  const filterColleges = (colleges, type) => {
    return colleges.filter(college => {
      const matchesLocation = !formData.location || 
        college.location.toLowerCase().includes(formData.location.toLowerCase());
      const matchesType = !type || college.type.toLowerCase() === type.toLowerCase();
      return matchesLocation && matchesType;
    });
  };

  if (showResults && decision) {
    return (
      <Container className="py-4">
        <Card className="shadow">
          <Card.Header className="bg-primary text-white">
            <h3>Your College Admission Recommendation</h3>
          </Card.Header>
          <Card.Body>
            <Alert variant={decision.recommendation === 'counseling' ? 'success' : 
                          decision.recommendation === 'management' ? 'warning' : 'info'}>
              <h5>Recommendation: {decision.recommendation === 'both' ? 'Both Counseling & Management' : 
                                   decision.recommendation === 'counseling' ? 'Go for Counseling' : 'Go for Management Quota'}</h5>
              <p>{decision.reason}</p>
            </Alert>

            {(decision.recommendation === 'counseling' || decision.recommendation === 'both') && (
              <div className="mb-4">
                <h4>Government Colleges (Counseling)</h4>
                <Row>
                  {filterColleges(collegeData.counseling).map((college, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <Card>
                        <Card.Body>
                          <h6>{college.name}</h6>
                          <p className="mb-1"><strong>Location:</strong> {college.location}</p>
                          <p className="mb-1"><strong>Type:</strong> <Badge bg="success">{college.type}</Badge></p>
                          <p className="mb-1"><strong>Cutoff:</strong> {college.cutoff}</p>
                          <p className="mb-1"><strong>Courses:</strong> {college.courses.join(', ')}</p>
                          <p className="mb-1"><strong>Contact:</strong> {college.contact}</p>
                          <Button 
                            variant="outline-primary" 
                            size="sm" 
                            href={college.website} 
                            target="_blank"
                          >
                            Visit Website
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            )}

            {(decision.recommendation === 'management' || decision.recommendation === 'both') && (
              <div className="mb-4">
                <h4>Private Colleges (Management Quota)</h4>
                <Row>
                  {filterColleges(collegeData.management).map((college, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <Card>
                        <Card.Body>
                          <h6>{college.name}</h6>
                          <p className="mb-1"><strong>Location:</strong> {college.location}</p>
                          <p className="mb-1"><strong>Type:</strong> <Badge bg="warning">{college.type}</Badge></p>
                          <p className="mb-1"><strong>Cutoff:</strong> {college.cutoff}</p>
                          <p className="mb-1"><strong>Fees:</strong> {college.fees}</p>
                          <p className="mb-1"><strong>Courses:</strong> {college.courses.join(', ')}</p>
                          <p className="mb-1"><strong>Contact:</strong> {college.contact}</p>
                          <Button 
                            variant="outline-primary" 
                            size="sm" 
                            href={college.website} 
                            target="_blank"
                          >
                            Visit Website
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            )}

            <div className="text-center">
              <Button variant="secondary" onClick={() => setShowResults(false)}>
                Back to Form
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Card className="shadow">
        <Card.Header className="bg-primary text-white">
          <h3>Class 12 College Decision Helper</h3>
          <p className="mb-0">Get personalized recommendations for counseling vs management quota</p>
        </Card.Header>
        <Card.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Your 12th Marks (%)</Form.Label>
                  <Form.Control
                    type="number"
                    name="marks"
                    value={formData.marks}
                    onChange={handleInputChange}
                    placeholder="Enter your percentage"
                    min="0"
                    max="100"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expected Cutoff (%)</Form.Label>
                  <Form.Control
                    type="number"
                    name="cutoff"
                    value={formData.cutoff}
                    onChange={handleInputChange}
                    placeholder="Expected cutoff for your course"
                    min="0"
                    max="100"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Your Interests/Course Preference</Form.Label>
              <Form.Control
                type="text"
                name="interests"
                value={formData.interests}
                onChange={handleInputChange}
                placeholder="e.g., Computer Science, Medicine, Engineering"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Budget (Optional)</Form.Label>
                  <Form.Select name="budget" value={formData.budget} onChange={handleInputChange}>
                    <option value="">Select Budget Range</option>
                    <option value="low">Under ₹1 Lakh/year</option>
                    <option value="medium">₹1-3 Lakhs/year</option>
                    <option value="high">Above ₹3 Lakhs/year</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Preferred Location (Optional)</Form.Label>
                  <Form.Control
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Delhi, Mumbai, Bangalore"
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="text-center">
              <Button 
                variant="primary" 
                size="lg"
                onClick={makeDecision}
                disabled={!formData.marks || !formData.cutoff}
              >
                Get Recommendation
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Class12Decision;

