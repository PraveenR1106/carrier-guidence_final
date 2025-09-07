import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Table, Badge } from 'react-bootstrap';

const CourseEligibility = () => {
  const [selectedGroup, setSelectedGroup] = useState('');
  const [showResults, setShowResults] = useState(false);

  const eligibilityData = {
    'science-pcm': {
      group: 'Science (PCM)',
      description: 'Physics, Chemistry, Mathematics',
      courses: [
        {
          name: 'Engineering (B.Tech/B.E)',
          eligibility: 'JEE Main/Advanced, State Engineering Entrance',
          cutoff: 'Varies by college (60-95% in PCM)',
          colleges: ['IITs', 'NITs', 'IIITs', 'State Engineering Colleges'],
          opportunities: ['Software Engineer', 'Mechanical Engineer', 'Civil Engineer', 'Electronics Engineer']
        },
        {
          name: 'Architecture (B.Arch)',
          eligibility: 'NATA (National Aptitude Test in Architecture)',
          cutoff: '50% in PCM + NATA score',
          colleges: ['SPA Delhi', 'CEPT Ahmedabad', 'NITs with Architecture'],
          opportunities: ['Architect', 'Urban Planner', 'Interior Designer', 'Landscape Architect']
        },
        {
          name: 'Computer Science',
          eligibility: 'JEE Main or Direct Admission',
          cutoff: '70-95% in PCM',
          colleges: ['IITs', 'NITs', 'IIITs', 'Top Private Colleges'],
          opportunities: ['Software Developer', 'Data Scientist', 'AI/ML Engineer', 'Cybersecurity Expert']
        }
      ]
    },
    'science-pcb': {
      group: 'Science (PCB)',
      description: 'Physics, Chemistry, Biology',
      courses: [
        {
          name: 'Medicine (MBBS)',
          eligibility: 'NEET (National Eligibility cum Entrance Test)',
          cutoff: '50% in PCB (General), 40% (SC/ST/OBC)',
          colleges: ['AIIMS', 'JIPMER', 'State Medical Colleges', 'Private Medical Colleges'],
          opportunities: ['Doctor', 'Surgeon', 'Medical Researcher', 'Public Health Specialist']
        },
        {
          name: 'Dental (BDS)',
          eligibility: 'NEET',
          cutoff: '50% in PCB',
          colleges: ['Government Dental Colleges', 'Private Dental Colleges'],
          opportunities: ['Dentist', 'Oral Surgeon', 'Orthodontist', 'Dental Researcher']
        },
        {
          name: 'Veterinary Science (BVSc)',
          eligibility: 'NEET or ICAR AIEEA',
          cutoff: '50% in PCB',
          colleges: ['IVRI', 'State Veterinary Colleges', 'ICAR Institutes'],
          opportunities: ['Veterinarian', 'Animal Researcher', 'Wildlife Biologist', 'Livestock Specialist']
        },
        {
          name: 'Pharmacy (B.Pharm)',
          eligibility: 'NEET or State Pharmacy Entrance',
          cutoff: '50% in PCB',
          colleges: ['NIPER', 'State Pharmacy Colleges', 'Private Pharmacy Colleges'],
          opportunities: ['Pharmacist', 'Drug Researcher', 'Pharmaceutical Sales', 'Clinical Research']
        }
      ]
    },
    'commerce': {
      group: 'Commerce',
      description: 'Accountancy, Business Studies, Economics',
      courses: [
        {
          name: 'Chartered Accountancy (CA)',
          eligibility: 'CA Foundation after 12th',
          cutoff: '50% in 12th',
          colleges: ['ICAI Institutes', 'Coaching Centers'],
          opportunities: ['Chartered Accountant', 'Financial Advisor', 'Tax Consultant', 'Auditor']
        },
        {
          name: 'Business Administration (BBA)',
          eligibility: 'Direct Admission or Entrance Tests',
          cutoff: '50-70% in 12th',
          colleges: ['Delhi University', 'Symbiosis', 'Christ University', 'Private B-Schools'],
          opportunities: ['Business Manager', 'Marketing Manager', 'HR Manager', 'Entrepreneur']
        },
        {
          name: 'Commerce (B.Com)',
          eligibility: 'Direct Admission',
          cutoff: '45-60% in 12th',
          colleges: ['Delhi University', 'Mumbai University', 'State Universities'],
          opportunities: ['Accountant', 'Banking Professional', 'Financial Analyst', 'Tax Consultant']
        },
        {
          name: 'Company Secretary (CS)',
          eligibility: 'CS Foundation after 12th',
          cutoff: '50% in 12th',
          colleges: ['ICSI Institutes'],
          opportunities: ['Company Secretary', 'Legal Advisor', 'Corporate Governance Expert']
        }
      ]
    },
    'arts': {
      group: 'Arts/Humanities',
      description: 'History, Political Science, Literature',
      courses: [
        {
          name: 'Law (LLB)',
          eligibility: 'CLAT, AILET, or Direct Admission',
          cutoff: '45% in 12th',
          colleges: ['NLUs', 'Delhi University', 'Mumbai University', 'Private Law Colleges'],
          opportunities: ['Lawyer', 'Judge', 'Legal Advisor', 'Corporate Counsel']
        },
        {
          name: 'Journalism & Mass Communication',
          eligibility: 'Direct Admission or Entrance Tests',
          cutoff: '50% in 12th',
          colleges: ['Delhi University', 'Jamia Millia', 'Symbiosis', 'Private Media Colleges'],
          opportunities: ['Journalist', 'News Anchor', 'Content Writer', 'Media Producer']
        },
        {
          name: 'Psychology (B.A/B.Sc)',
          eligibility: 'Direct Admission',
          cutoff: '45-60% in 12th',
          colleges: ['Delhi University', 'Mumbai University', 'Private Universities'],
          opportunities: ['Psychologist', 'Counselor', 'HR Professional', 'Social Worker']
        },
        {
          name: 'Public Administration',
          eligibility: 'Direct Admission',
          cutoff: '45% in 12th',
          colleges: ['Delhi University', 'JNU', 'State Universities'],
          opportunities: ['Civil Servant', 'Administrative Officer', 'Policy Analyst', 'Government Official']
        }
      ]
    },
    'agriculture': {
      group: 'Agriculture',
      description: 'Biology, Agriculture, Environmental Science',
      courses: [
        {
          name: 'Agriculture (B.Sc Agriculture)',
          eligibility: 'ICAR AIEEA or State Agriculture Entrance',
          cutoff: '50% in 12th',
          colleges: ['IARI', 'State Agriculture Universities', 'ICAR Institutes'],
          opportunities: ['Agricultural Scientist', 'Farm Manager', 'Agri-Business Manager', 'Research Scientist']
        },
        {
          name: 'Horticulture (B.Sc Horticulture)',
          eligibility: 'ICAR AIEEA or Direct Admission',
          cutoff: '50% in 12th',
          colleges: ['State Agriculture Universities', 'ICAR Institutes'],
          opportunities: ['Horticulturist', 'Landscape Designer', 'Nursery Manager', 'Research Scientist']
        },
        {
          name: 'Forestry (B.Sc Forestry)',
          eligibility: 'ICAR AIEEA or State Entrance',
          cutoff: '50% in 12th',
          colleges: ['State Agriculture Universities', 'ICAR Institutes'],
          opportunities: ['Forest Officer', 'Wildlife Biologist', 'Environmental Consultant', 'Conservation Scientist']
        },
        {
          name: 'Food Technology (B.Tech Food Technology)',
          eligibility: 'JEE Main or Direct Admission',
          cutoff: '60% in 12th',
          colleges: ['IITs', 'NITs', 'State Engineering Colleges'],
          opportunities: ['Food Technologist', 'Quality Control Manager', 'Research Scientist', 'Product Developer']
        }
      ]
    }
  };

  const handleGroupSelect = (group) => {
    setSelectedGroup(group);
    setShowResults(true);
  };

  const resetSelection = () => {
    setSelectedGroup('');
    setShowResults(false);
  };

  if (showResults && selectedGroup) {
    const data = eligibilityData[selectedGroup];
    
    return (
      <Container className="py-4">
        <Card className="shadow">
          <Card.Header className="bg-success text-white">
            <h3>Course Eligibility for {data.group}</h3>
            <p className="mb-0">{data.description}</p>
          </Card.Header>
          <Card.Body>
            <Alert variant="info">
              <h5>Available Courses After Class 12th</h5>
              <p>Based on your Class 12 stream, here are the courses you can pursue:</p>
            </Alert>

            {data.courses.map((course, index) => (
              <Card key={index} className="mb-4">
                <Card.Header>
                  <h5>{course.name}</h5>
                </Card.Header>
                <Card.Body>
                  <Table responsive>
                    <tbody>
                      <tr>
                        <td><strong>Eligibility:</strong></td>
                        <td>{course.eligibility}</td>
                      </tr>
                      <tr>
                        <td><strong>Cutoff:</strong></td>
                        <td>{course.cutoff}</td>
                      </tr>
                      <tr>
                        <td><strong>Top Colleges:</strong></td>
                        <td>{course.colleges.join(', ')}</td>
                      </tr>
                      <tr>
                        <td><strong>Career Opportunities:</strong></td>
                        <td>
                          {course.opportunities.map((opp, idx) => (
                            <Badge key={idx} bg="secondary" className="me-1 mb-1">
                              {opp}
                            </Badge>
                          ))}
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            ))}

            <div className="text-center">
              <Button variant="primary" onClick={resetSelection}>
                Choose Different Group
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
          <h3>Course Eligibility Guide</h3>
          <p className="mb-0">Select your Class 12 stream to see eligibility criteria for higher education courses</p>
        </Card.Header>
        <Card.Body>
          <div className="row">
            {Object.entries(eligibilityData).map(([key, data]) => (
              <div key={key} className="col-md-6 col-lg-4 mb-3">
                <Card 
                  className="h-100 cursor-pointer"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleGroupSelect(key)}
                >
                  <Card.Body className="text-center">
                    <h5>{data.group}</h5>
                    <p className="text-muted">{data.description}</p>
                    <Button variant="outline-primary" size="sm">
                      View Eligibility
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CourseEligibility;

