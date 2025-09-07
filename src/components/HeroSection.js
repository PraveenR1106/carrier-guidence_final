import { Button } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext";
import { useState, useEffect } from "react";

function HeroSection() {
  const { user, loading } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '40px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}>
          <div className="spinner-border text-white" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '20px'
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '100px',
        height: '100px',
        background: 'rgba(102, 126, 234, 0.08)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
      }}></div>
      
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '15%',
        width: '60px',
        height: '60px',
        background: 'rgba(102, 126, 234, 0.06)',
        borderRadius: '50%',
        animation: 'float 4s ease-in-out infinite reverse',
        transform: `translate(${mousePosition.x * -0.008}px, ${mousePosition.y * -0.008}px)`
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '20%',
        width: '80px',
        height: '80px',
        background: 'rgba(102, 126, 234, 0.05)',
        borderRadius: '50%',
        animation: 'float 5s ease-in-out infinite',
        transform: `translate(${mousePosition.x * 0.012}px, ${mousePosition.y * 0.012}px)`
      }}></div>

      {/* Main Welcome Container */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        borderRadius: '30px',
        padding: '60px 40px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        maxWidth: '600px',
        width: '100%',
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Shimmer Effect */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
          animation: 'shimmer 3s infinite'
        }}></div>

        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: '800', 
          color: '#1a1a1a',
          marginBottom: '1.5rem',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          animation: 'glow 2s ease-in-out infinite alternate'
        }}>
          Welcome, {user ? user.name : 'Student'}! 👋
        </h1>
        
        <p style={{ 
          fontSize: '1.4rem', 
          color: '#4a4a4a',
          marginBottom: '3rem',
          lineHeight: '1.6',
          textShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 1s ease-out 0.3s both'
        }}>
          Your personalized career & education advisor is here to guide you
        </p>
        
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center',
          flexWrap: 'wrap',
          animation: 'fadeInUp 1s ease-out 0.6s both'
        }}>
          <Button 
            variant="primary" 
            size="lg" 
            href="/dashboard"
            style={{
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              border: 'none',
              borderRadius: '15px',
              padding: '15px 35px',
              fontSize: '1.2rem',
              fontWeight: '700',
              boxShadow: '0 8px 25px rgba(79, 172, 254, 0.4)',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              position: 'relative',
              overflow: 'hidden',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 15px 35px rgba(79, 172, 254, 0.6)';
              e.target.style.background = 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(79, 172, 254, 0.4)';
              e.target.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
            }}
          >
            Start Career Guidance
          </Button>
          
          <Button 
            variant="primary" 
            size="lg" 
            href="/profile"
            style={{
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              border: 'none',
              borderRadius: '15px',
              padding: '15px 35px',
              fontSize: '1.2rem',
              fontWeight: '700',
              color: 'white',
              boxShadow: '0 8px 25px rgba(118, 75, 162, 0.4)',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 15px 35px rgba(118, 75, 162, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)';
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(118, 75, 162, 0.4)';
            }}
          >
            Update Profile
          </Button>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes glow {
          0% { text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3); }
          100% { text-shadow: 0 4px 20px rgba(79, 172, 254, 0.6), 0 0 30px rgba(79, 172, 254, 0.4); }
        }
        
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 768px) {
          .hero-container h1 {
            font-size: 2.5rem !important;
          }
          .hero-container p {
            font-size: 1.2rem !important;
          }
          .hero-buttons {
            flex-direction: column !important;
            align-items: center !important;
          }
        }
      `}</style>
    </div>
  );
}
export default HeroSection;
