import { Container, Form, Button, Card, Alert, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import '../styles/enhanced.css';
import '../styles/profile-template.css';

function Profile({ setIsProfileUpdated }) {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [editMode, setEditMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // temporary form state - pre-populate with user data from login
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    nickName: "",
    gender: "",
    country: "",
    language: "",
    timeZone: "",
    phone: "",
    dob: "",
    location: "",
    educationLevel: "",
    studentClass: "",
    shortTermGoal: "",
    longTermGoal: "",
    interests: "",
    preferredStream: "",
    targetColleges: ""
  });

  // Update form data when user changes
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || "",
        email: user.email || ""
      }));
    }
  }, [user]);

  // Fetch existing profile data on component mount
  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    if (!user || !user._id) {
      console.log("No user or user ID available");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/users/profile/${user._id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.profile) {
          setProfileData(data.profile);
          setFormData(prev => ({
            ...prev,
            ...data.profile,
            name: user.name || "", // Always use login name
            email: user.email || "" // Always use login email
          }));
          setEditMode(false);
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Validate user and userId
    if (!user || !user._id) {
      setMessage("User not logged in. Please login first.");
      setMessageType("error");
      setLoading(false);
      return;
    }

    try {
      // Prepare the request data
      const requestData = {
        userId: user._id,
        ...formData,
        name: user.name,
        email: user.email
      };

      console.log("Sending profile data:", requestData);

      const response = await fetch(`http://localhost:5000/api/users/profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(requestData)
      });

      console.log("Response status:", response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log("Profile updated successfully:", data);
        
        // Update local state
        setProfileData(formData);
        if (setIsProfileUpdated) {
          setIsProfileUpdated(true);
        }
        setEditMode(false);
        setMessage("Profile updated successfully! ");
        setMessageType("success");
      } else {
        const errorData = await response.json();
        console.error("Profile update failed:", errorData);
        setMessage(errorData.message || "Failed to update profile");
        setMessageType("error");
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage("Network error. Please try again.");
      setMessageType("error");
    }

    setLoading(false);
  };

  const calculateProgress = () => {
    const fields = ['phone', 'dob', 'location', 'educationLevel', 'studentClass', 'interests', 'preferredStream', 'shortTermGoal', 'longTermGoal', 'targetColleges'];
    const filledFields = fields.filter(field => formData[field] && formData[field].trim() !== '');
    return Math.round((filledFields.length / fields.length) * 100);
  };

  if (loading && !profileData) {
    return (
      <div className="profile-template-container">
        <div className="profile-loading-container">
          <div className="profile-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-template-container" style={{marginTop: 0, paddingTop: 0}}>
      <div className="profile-template-card" style={{marginTop: 0}}>
        {/* Header Section */}
        <div className="profile-header-section">
          <h1 className="profile-welcome-text">Welcome, {user?.name || 'User'}</h1>
          <p className="profile-subtitle-text">Manage your profile settings</p>
          
          <div className="profile-user-section">
            <div className="profile-avatar">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="profile-user-info">
              <h3>{user?.name || 'User Name'}</h3>
              <p>{user?.email || 'user@example.com'}</p>
            </div>
          </div>
        </div>

        {/* Form/Display Section */}
        <div className={editMode || !profileData ? "profile-form-section" : "profile-display-section"}>
          {message && (
            <Alert variant={messageType === "success" ? "success" : "danger"} className="profile-alert">
              {message}
            </Alert>
          )}

          {editMode || !profileData ? (
            <form onSubmit={handleSubmit}>
              <h2 className="profile-section-title">Personal Information</h2>
              
              <div className="profile-form-grid">
                <div className="profile-form-group">
                  <label className="profile-form-label">Full Name</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    disabled={true}
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Nick Name</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="nickName"
                    value={formData.nickName || ''}
                    onChange={handleChange}
                    placeholder="Your preferred name"
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Gender</label>
                  <select
                    className="profile-form-select"
                    name="gender"
                    value={formData.gender || ''}
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Country</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="country"
                    value={formData.country || ''}
                    onChange={handleChange}
                    placeholder="Your country"
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Language</label>
                  <select
                    className="profile-form-select"
                    name="language"
                    value={formData.language || ''}
                    onChange={handleChange}
                  >
                    <option value="">Select Language</option>
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                  </select>
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Time Zone</label>
                  <select
                    className="profile-form-select"
                    name="timeZone"
                    value={formData.timeZone || ''}
                    onChange={handleChange}
                  >
                    <option value="">Select Time Zone</option>
                    <option value="ist">IST (UTC+5:30)</option>
                    <option value="pst">PST (UTC-8)</option>
                    <option value="est">EST (UTC-5)</option>
                    <option value="gmt">GMT (UTC+0)</option>
                  </select>
                </div>
              </div>

              <h2 className="profile-section-title">Contact Information</h2>
              
              <div className="profile-form-grid">
                <div className="profile-form-group">
                  <label className="profile-form-label">Phone Number</label>
                  <input
                    className="profile-form-input"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Date of Birth</label>
                  <input
                    className="profile-form-input"
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>

                <div className="profile-form-group full-width">
                  <label className="profile-form-label">Location (City, State)</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Your current location"
                  />
                </div>
              </div>

              <h2 className="profile-section-title">Education & Career</h2>

              <div className="profile-form-grid">
                <div className="profile-form-group">
                  <label className="profile-form-label">Current Education Level</label>
                  <select
                    className="profile-form-select"
                    name="educationLevel"
                    value={formData.educationLevel}
                    onChange={handleChange}
                  >
                    <option value="">Select Education Level</option>
                    <option value="10th">10th Standard</option>
                    <option value="12th">12th Standard</option>
                    <option value="undergraduate">Undergraduate</option>
                    <option value="postgraduate">Postgraduate</option>
                  </select>
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Current Class/Year</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="studentClass"
                    value={formData.studentClass}
                    onChange={handleChange}
                    placeholder="e.g., 12th Grade, 2nd Year"
                  />
                </div>

                <div className="profile-form-group full-width">
                  <label className="profile-form-label">Preferred Stream/Field</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="preferredStream"
                    value={formData.preferredStream}
                    onChange={handleChange}
                    placeholder="e.g., Science, Commerce, Arts"
                  />
                </div>
              </div>

              <h2 className="profile-section-title">Interests & Goals</h2>

              <div className="profile-form-grid">
                <div className="profile-form-group full-width">
                  <label className="profile-form-label">Interests & Hobbies</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="interests"
                    value={formData.interests}
                    onChange={handleChange}
                    placeholder="Your interests and hobbies"
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Short-Term Goal (1-2 years)</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="shortTermGoal"
                    value={formData.shortTermGoal}
                    onChange={handleChange}
                    placeholder="Your immediate goals"
                  />
                </div>

                <div className="profile-form-group">
                  <label className="profile-form-label">Long-Term Goal (5+ years)</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="longTermGoal"
                    value={formData.longTermGoal}
                    onChange={handleChange}
                    placeholder="Your future aspirations"
                  />
                </div>

                <div className="profile-form-group full-width">
                  <label className="profile-form-label">Target Colleges/Universities</label>
                  <input
                    className="profile-form-input"
                    type="text"
                    name="targetColleges"
                    value={formData.targetColleges}
                    onChange={handleChange}
                    placeholder="Colleges you're interested in"
                  />
                </div>
              </div>

              <button 
                className="profile-submit-btn"
                type="submit" 
                disabled={loading}
              >
                {loading ? 'Saving Profile...' : (profileData ? 'Update Profile' : 'Save Profile')}
              </button>
            </form>
          ) : (
            <div>
              <h2 className="profile-section-title">Profile Information</h2>
              <div className="profile-display-grid">
                <div className="profile-display-item">
                  <span className="profile-display-label">Phone</span>
                  <span className="profile-display-value">{profileData.phone || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Date of Birth</span>
                  <span className="profile-display-value">{profileData.dob || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Location</span>
                  <span className="profile-display-value">{profileData.location || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Education Level</span>
                  <span className="profile-display-value">{profileData.educationLevel || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Current Class</span>
                  <span className="profile-display-value">{profileData.studentClass || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Preferred Stream</span>
                  <span className="profile-display-value">{profileData.preferredStream || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Interests</span>
                  <span className="profile-display-value">{profileData.interests || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Short-Term Goal</span>
                  <span className="profile-display-value">{profileData.shortTermGoal || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Long-Term Goal</span>
                  <span className="profile-display-value">{profileData.longTermGoal || 'Not provided'}</span>
                </div>
                <div className="profile-display-item">
                  <span className="profile-display-label">Target Colleges</span>
                  <span className="profile-display-value">{profileData.targetColleges || 'Not provided'}</span>
                </div>
              </div>
              
              {!editMode && profileData && (
                <button 
                  className="profile-submit-btn"
                  onClick={() => setEditMode(true)}
                  style={{marginTop: '30px'}}
                >
                  Edit Profile
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
