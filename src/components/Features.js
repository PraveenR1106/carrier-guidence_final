import { Container, Row, Col, Card } from "react-bootstrap";
import '../styles/enhanced.css';

function Features() {
  const features = [
    {
      title: "Class 10 Interest Assessment",
      text: "Take our comprehensive quiz to discover your interests and get recommendations for Class 12 stream selection.",
      icon: "🎯"
    },
    {
      title: "Course Eligibility Guide", 
      text: "Explore eligibility criteria for different courses after 12th based on your stream and interests.",
      icon: "📚"
    },
    {
      title: "Class 12 Decision Helper",
      text: "Get personalized recommendations for counseling vs management quota based on your marks and preferences.",
      icon: "🎓"
    },
    {
      title: "Career Opportunities",
      text: "Explore detailed career paths, job roles, companies, and salary information for various courses.",
      icon: "💼"
    },
    {
      title: "College Database",
      text: "Access comprehensive information about colleges with filters for location, type, and cutoff requirements.",
      icon: "🏫"
    },
    {
      title: "AI-Powered Help",
      text: "Get instant answers to your career and education questions with our Google Gemini-powered AI counselor.",
      icon: "🤖"
    }
  ];

  return (
    <Container className="py-5" style={{ background: 'linear-gradient(135deg, #fafbff 0%, #f0f2ff 100%)', borderRadius: '20px', marginTop: '50px' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ 
          fontSize: '3rem', 
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '1rem'
        }}>
          Our Features
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Comprehensive tools and guidance to help you make informed career decisions
        </p>
      </div>
      
      <Row>
        {features.map((f, i) => (
          <Col md={4} key={i} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-description">{f.text}</p>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
export default Features;
