import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col, Badge, ListGroup } from 'react-bootstrap';
import '../styles/career-opportunities-enhanced.css';

const CourseOpportunities = () => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [showOpportunities, setShowOpportunities] = useState(false);

  const courseData = {
    'computer-science': {
      name: 'Computer Science & Engineering',
      opportunities: [
        {
          category: 'Software Development',
          jobs: [
            'Software Engineer', 'Full Stack Developer', 'Mobile App Developer',
            'Web Developer', 'DevOps Engineer', 'Cloud Engineer'
          ],
          companies: ['Google', 'Microsoft', 'Amazon', 'Facebook', 'Apple', 'Netflix'],
          salary: '₹6-25 LPA'
        },
        {
          category: 'Data Science & AI/ML',
          jobs: [
            'Data Scientist', 'Machine Learning Engineer', 'AI Research Scientist',
            'Data Analyst', 'Business Intelligence Analyst', 'Deep Learning Engineer'
          ],
          companies: ['Google AI', 'OpenAI', 'Tesla', 'NVIDIA', 'IBM Watson'],
          salary: '₹8-30 LPA'
        },
        {
          category: 'Cybersecurity',
          jobs: [
            'Cybersecurity Analyst', 'Ethical Hacker', 'Security Architect',
            'Information Security Manager', 'Penetration Tester'
          ],
          companies: ['CrowdStrike', 'Palo Alto Networks', 'Symantec', 'FireEye'],
          salary: '₹7-20 LPA'
        },
        {
          category: 'Product Management',
          jobs: [
            'Product Manager', 'Technical Product Manager', 'Product Owner',
            'Growth Manager', 'Product Marketing Manager'
          ],
          companies: ['Google', 'Microsoft', 'Amazon', 'Uber', 'Airbnb'],
          salary: '₹10-35 LPA'
        }
      ]
    },
    'medicine': {
      name: 'Medicine (MBBS)',
      opportunities: [
        {
          category: 'Clinical Practice',
          jobs: [
            'General Physician', 'Specialist Doctor', 'Surgeon', 'Pediatrician',
            'Gynecologist', 'Cardiologist', 'Neurologist', 'Psychiatrist'
          ],
          companies: ['Government Hospitals', 'Private Hospitals', 'Corporate Hospitals'],
          salary: '₹8-50 LPA'
        },
        {
          category: 'Research & Academia',
          jobs: [
            'Medical Researcher', 'Clinical Research Scientist', 'Medical Professor',
            'Biomedical Scientist', 'Epidemiologist'
          ],
          companies: ['AIIMS', 'ICMR', 'WHO', 'Pharmaceutical Companies'],
          salary: '₹6-20 LPA'
        },
        {
          category: 'Public Health',
          jobs: [
            'Public Health Officer', 'Epidemiologist', 'Health Policy Analyst',
            'Community Health Worker', 'Medical Officer'
          ],
          companies: ['WHO', 'UNICEF', 'Government Health Departments'],
          salary: '₹5-15 LPA'
        }
      ]
    },
    'engineering': {
      name: 'Engineering (Various Branches)',
      opportunities: [
        {
          category: 'Core Engineering',
          jobs: [
            'Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer',
            'Chemical Engineer', 'Aerospace Engineer', 'Automotive Engineer'
          ],
          companies: ['TATA', 'Reliance', 'L&T', 'BHEL', 'ISRO', 'DRDO'],
          salary: '₹4-15 LPA'
        },
        {
          category: 'Research & Development',
          jobs: [
            'R&D Engineer', 'Research Scientist', 'Design Engineer',
            'Innovation Manager', 'Technical Consultant'
          ],
          companies: ['ISRO', 'DRDO', 'BARC', 'Private R&D Labs'],
          salary: '₹6-18 LPA'
        },
        {
          category: 'Management & Consulting',
          jobs: [
            'Project Manager', 'Engineering Manager', 'Technical Consultant',
            'Operations Manager', 'Quality Manager'
          ],
          companies: ['McKinsey', 'BCG', 'Deloitte', 'PwC', 'KPMG'],
          salary: '₹8-25 LPA'
        }
      ]
    },
    'commerce': {
      name: 'Commerce & Business',
      opportunities: [
        {
          category: 'Finance & Banking',
          jobs: [
            'Investment Banker', 'Financial Analyst', 'Bank Manager',
            'Credit Analyst', 'Risk Manager', 'Treasury Manager'
          ],
          companies: ['Goldman Sachs', 'JP Morgan', 'HDFC Bank', 'ICICI Bank', 'SBI'],
          salary: '₹5-20 LPA'
        },
        {
          category: 'Accounting & Auditing',
          jobs: [
            'Chartered Accountant', 'Auditor', 'Tax Consultant',
            'Financial Controller', 'Cost Accountant'
          ],
          companies: ['Big 4 Firms', 'CA Firms', 'Corporate Companies'],
          salary: '₹4-15 LPA'
        },
        {
          category: 'Marketing & Sales',
          jobs: [
            'Marketing Manager', 'Sales Manager', 'Brand Manager',
            'Digital Marketing Specialist', 'Business Development Manager'
          ],
          companies: ['Unilever', 'P&G', 'Nestle', 'Amazon', 'Flipkart'],
          salary: '₹4-18 LPA'
        }
      ]
    },
    'agriculture': {
      name: 'Agriculture & Allied Sciences',
      opportunities: [
        {
          category: 'Agricultural Research',
          jobs: [
            'Agricultural Scientist', 'Plant Breeder', 'Soil Scientist',
            'Crop Scientist', 'Agricultural Economist'
          ],
          companies: ['ICAR', 'IARI', 'State Agriculture Universities', 'Private Agri Companies'],
          salary: '₹4-12 LPA'
        },
        {
          category: 'Government Services',
          jobs: [
            'Agricultural Officer', 'Extension Officer', 'Block Development Officer',
            'UPSC Agriculture Services', 'State Agriculture Services'
          ],
          companies: ['Government Departments', 'UPSC', 'State PSCs'],
          salary: '₹5-15 LPA'
        },
        {
          category: 'Agri-Business',
          jobs: [
            'Farm Manager', 'Agri-Business Manager', 'Supply Chain Manager',
            'Agricultural Consultant', 'Rural Development Officer'
          ],
          companies: ['ITC', 'Mahindra Agri', 'Bayer', 'Syngenta'],
          salary: '₹4-10 LPA'
        }
      ]
    },
    'arts': {
      name: 'Arts & Humanities',
      opportunities: [
        {
          category: 'Education & Teaching',
          jobs: [
            'School Teacher', 'College Professor', 'Educational Consultant',
            'Curriculum Developer', 'Training Manager'
          ],
          companies: ['Schools', 'Colleges', 'Universities', 'Coaching Institutes'],
          salary: '₹3-12 LPA'
        },
        {
          category: 'Media & Communication',
          jobs: [
            'Journalist', 'Content Writer', 'Social Media Manager',
            'Public Relations Officer', 'Media Producer'
          ],
          companies: ['News Channels', 'Newspapers', 'Digital Media Companies'],
          salary: '₹3-10 LPA'
        },
        {
          category: 'Government Services',
          jobs: [
            'Civil Services (IAS/IPS)', 'State Services', 'Banking Services',
            'Defense Services', 'Police Services'
          ],
          companies: ['Government of India', 'State Governments', 'Public Sector'],
          salary: '₹5-20 LPA'
        }
      ]
    }
  };

  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
    setShowOpportunities(true);
  };

  const resetSelection = () => {
    setSelectedCourse('');
    setShowOpportunities(false);
  };

  if (showOpportunities && selectedCourse) {
    const data = courseData[selectedCourse];
    
    return (
      <div className="career-detail-container">
        <div style={{width: '100%'}}>
          <Card className="career-main-card">
            <Card.Header className="career-detail-header">
              <h3 className="career-detail-title">🚀 Career Opportunities in {data.name}</h3>
            </Card.Header>
            <Card.Body className="career-body">
              <div className="container-fluid px-4">
                <div className="row">
                  <div className="col-12">
                    <div className="career-info-alert">
                      <h5 className="career-info-title">🎯 Explore Your Career Path</h5>
                      <p className="career-info-text">Here are the various career opportunities available in {data.name}:</p>
                    </div>
                  </div>
                </div>

                {data.opportunities.map((category, index) => (
                  <div key={index} className="row mb-4">
                    <div className="col-12">
                      <Card className="career-category-card">
                        <Card.Header className="career-category-header">
                          <h5 className="career-category-title">{category.category}</h5>
                        </Card.Header>
                        <Card.Body className="career-category-body">
                          <Row>
                            <Col lg={4} md={6} className="mb-3">
                              <h6 className="career-section-title">Job Roles:</h6>
                              <ListGroup className="career-job-list">
                                {category.jobs.map((job, idx) => (
                                  <ListGroup.Item key={idx} className="career-job-item">
                                    <span className="career-job-badge">{idx + 1}</span>
                                    {job}
                                  </ListGroup.Item>
                                ))}
                              </ListGroup>
                            </Col>
                            <Col lg={4} md={6} className="mb-3">
                              <h6 className="career-section-title">Top Companies:</h6>
                              <ListGroup className="career-job-list">
                                {category.companies.map((company, idx) => (
                                  <ListGroup.Item key={idx} className="career-job-item">
                                    <span className="career-company-badge">{idx + 1}</span>
                                    {company}
                                  </ListGroup.Item>
                                ))}
                              </ListGroup>
                            </Col>
                            <Col lg={4} md={12} className="mb-3">
                              <h6 className="career-section-title">Salary Range:</h6>
                              <div className="career-salary-section">
                                <h4 className="career-salary-amount">{category.salary}</h4>
                                <small className="career-salary-label">Starting to Experienced</small>
                              </div>
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    </div>
                  </div>
                ))}

                <div className="row">
                  <div className="col-12 text-center">
                    <Button className="career-back-btn" onClick={resetSelection}>
                      🔍 Explore Other Courses
                    </Button>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="career-opportunities-container">
      <div style={{width: '100%'}}>
        <Card className="career-main-card">
          <Card.Header className="career-header">
            <div className="career-header-content">
              <h3 className="career-title">🎯 Course Career Opportunities</h3>
              <p className="career-subtitle">Select a course to explore career opportunities and job prospects</p>
            </div>
          </Card.Header>
          <Card.Body className="career-body">
            <div className="container-fluid px-4">
              <div className="row">
                <div className="col-12">
                  <div className="career-course-grid">
                    {Object.entries(courseData).map(([key, data]) => (
                      <Card 
                        key={key}
                        className="career-course-card"
                        data-course={key}
                        onClick={() => handleCourseSelect(key)}
                      >
                        <Card.Body className="career-course-body">
                          <div className="career-course-icon"></div>
                          <h5 className="career-course-title">{data.name}</h5>
                          <p className="career-course-description">
                            {data.opportunities.length} career categories available
                          </p>
                          <Button className="career-explore-btn">
                            Explore Opportunities
                          </Button>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default CourseOpportunities;

