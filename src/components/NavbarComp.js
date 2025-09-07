import { Nav, Dropdown } from "react-bootstrap";
import { FiSettings, FiHome, FiUser, FiBookOpen, FiHelpCircle } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import '../styles/enhanced.css';

function NavbarComp() {
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="navbar-custom" style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 1000,
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '15px',
      padding: '12px 20px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <Nav className="d-flex align-items-center gap-4">
        <a 
          href="/home" 
          className="nav-link-custom"
          style={{ 
            color: 'var(--text-primary)', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            padding: '8px 12px',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.color = 'var(--primary-color)';
            e.target.style.background = 'rgba(102, 126, 234, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'var(--text-primary)';
            e.target.style.background = 'transparent';
          }}
        >
          <FiHome size={16} />
          Home
        </a>
        
        <a 
          href="/dashboard" 
          className="nav-link-custom"
          style={{ 
            color: 'var(--text-primary)', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            padding: '8px 12px',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.color = 'var(--primary-color)';
            e.target.style.background = 'rgba(102, 126, 234, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'var(--text-primary)';
            e.target.style.background = 'transparent';
          }}
        >
          <FiBookOpen size={16} />
          Dashboard
        </a>
        
        <Dropdown
          align="end"
          show={showDropdown}
          onToggle={() => setShowDropdown(!showDropdown)}
        >
          <Dropdown.Toggle
            as="span"
            id="settings-dropdown"
            style={{ 
              cursor: "pointer", 
              color: "var(--text-primary)",
              display: 'flex',
              alignItems: 'center',
              padding: '8px 12px',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = 'var(--primary-color)';
              e.target.style.background = 'rgba(102, 126, 234, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'var(--text-primary)';
              e.target.style.background = 'transparent';
            }}
          >
            <FiUser size={18} />
          </Dropdown.Toggle>
          <Dropdown.Menu style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            padding: '8px'
          }}>
            <Dropdown.Item 
              href="/profile"
              style={{ 
                color: 'var(--text-primary)',
                padding: '10px 16px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
                e.target.style.color = 'var(--primary-color)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = 'var(--text-primary)';
              }}
            >
              <FiUser size={16} />
              Profile
            </Dropdown.Item>
            <Dropdown.Item 
              onClick={handleLogout}
              style={{ 
                color: 'var(--danger-color)',
                padding: '10px 16px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              <FiSettings size={16} />
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Nav>
    </div>
  );
}
export default NavbarComp;
