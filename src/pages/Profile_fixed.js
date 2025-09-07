import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import '../styles/enhanced.css';
import '../styles/profile.css';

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

    // Debug: Check if user exists and has _id
    console.log("User data:", user);
    console.log("LocalStorage user:", localStorage.getItem('user'));
    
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
        setMessage("Profile updated successfully! 🎉");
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

  return (
    <div className="profile-container">
      <div className="interactive-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-icon">
            <i className="fas fa-user-circle"></i>
          </div>
          <h1 className="profile-title">Your Profile</h1>
          <p className="profile-subtitle">Complete your profile to get personalized career guidance</p>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${calculateProgress()}%` }}
              ></div>
            </div>
            <span className="progress-text">{calculateProgress()}% Complete</span>
          </div>
        </div>

        {message && (
          <Alert variant={messageType === "success" ? "success" : "danger"} className="profile-alert">
            {message}
          </Alert>
        )}

        {editMode ? (
          <div className="profile-form-container">
            <div className="form-sections">
              <div className="form-section">
                <h3 className="section-title">
                  <i className="fas fa-user"></i>
                  Personal Information
                </h3>
                <form className="interactive-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group floating-label disabled-field">
                      <input
                        className="form-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        placeholder=" "
                        disabled={true}
                      />
                      <label>Full Name</label>
                      <div className="field-icon">
                        <i className="fas fa-user"></i>
                      </div>
                    </div>

                    <div className="form-group floating-label disabled-field">
                      <input
                        className="form-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        placeholder=" "
                        disabled={true}
                      />
                      <label>Email Address</label>
                      <div className="field-icon">
                        <i className="fas fa-envelope"></i>
                      </div>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group floating-label">
                      <input
                        className="form-input"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder=" "
                      />
                      <label>Phone Number</label>
                      <div className="field-icon">
                        <i className="fas fa-phone"></i>
                      </div>
                    </div>

                    <div className="form-group floating-label">
                      <input
                        className="form-input"
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        placeholder=" "
                      />
                      <label>Date of Birth</label>
                      <div className="field-icon">
                        <i className="fas fa-calendar"></i>
                      </div>
                    </div>
                  </div>

                  <div className="form-group floating-label">
                    <input
                      className="form-input"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder=" "
                    />
                    <label>Location (City, State)</label>
                    <div className="field-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <i className="fas fa-graduation-cap"></i>
                      Education & Career
                    </h3>
                    
                    <div className="form-row">
                      <div className="form-group floating-label">
                        <select
                          className="form-input"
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
                        <label>Current Education Level</label>
                        <div className="field-icon">
                          <i className="fas fa-book"></i>
                        </div>
                      </div>

                      <div className="form-group floating-label">
                        <input
                          className="form-input"
                          type="text"
                          name="studentClass"
                          value={formData.studentClass}
                          onChange={handleChange}
                          placeholder=" "
                        />
                        <label>Current Class/Year</label>
                        <div className="field-icon">
                          <i className="fas fa-chalkboard"></i>
                        </div>
                      </div>
                    </div>

                    <div className="form-group floating-label">
                      <input
                        className="form-input"
                        type="text"
                        name="preferredStream"
                        value={formData.preferredStream}
                        onChange={handleChange}
                        placeholder=" "
                      />
                      <label>Preferred Stream/Field</label>
                      <div className="field-icon">
                        <i className="fas fa-compass"></i>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <i className="fas fa-heart"></i>
                      Interests & Goals
                    </h3>
                    
                    <div className="form-group floating-label">
                      <input
                        className="form-input"
                        type="text"
                        name="interests"
                        value={formData.interests}
                        onChange={handleChange}
                        placeholder=" "
                      />
                      <label>Interests & Hobbies</label>
                      <div className="field-icon">
                        <i className="fas fa-star"></i>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group floating-label">
                        <input
                          className="form-input"
                          type="text"
                          name="shortTermGoal"
                          value={formData.shortTermGoal}
                          onChange={handleChange}
                          placeholder=" "
                        />
                        <label>Short-Term Goal (1-2 years)</label>
                        <div className="field-icon">
                          <i className="fas fa-bullseye"></i>
                        </div>
                      </div>

                      <div className="form-group floating-label">
                        <input
                          className="form-input"
                          type="text"
                          name="longTermGoal"
                          value={formData.longTermGoal}
                          onChange={handleChange}
                          placeholder=" "
                        />
                        <label>Long-Term Goal (5+ years)</label>
                        <div className="field-icon">
                          <i className="fas fa-rocket"></i>
                        </div>
                      </div>
                    </div>

                    <div className="form-group floating-label">
                      <input
                        className="form-input"
                        type="text"
                        name="targetColleges"
                        value={formData.targetColleges}
                        onChange={handleChange}
                        placeholder=" "
                      />
                      <label>Target Colleges/Universities</label>
                      <div className="field-icon">
                        <i className="fas fa-university"></i>
                      </div>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button 
                      className="profile-submit-btn" 
                      type="submit" 
                      disabled={loading}
                    >
                      {loading && <div className="btn-spinner"></div>}
                      <i className="fas fa-save"></i>
                      {loading ? 'Saving Profile...' : (profileData ? 'Update Profile' : 'Save Profile')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className="profile-display">
            <div className="display-header">
              <h3 className="display-title">
                <i className="fas fa-check-circle"></i>
                Profile Complete
              </h3>
            </div>
            
            <div className="profile-grid">
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="item-content">
                  <strong>Phone</strong>
                  <p>{profileData.phone || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-calendar"></i>
                </div>
                <div className="item-content">
                  <strong>Date of Birth</strong>
                  <p>{profileData.dob || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="item-content">
                  <strong>Location</strong>
                  <p>{profileData.location || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="item-content">
                  <strong>Education Level</strong>
                  <p>{profileData.educationLevel || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-chalkboard"></i>
                </div>
                <div className="item-content">
                  <strong>Current Class</strong>
                  <p>{profileData.studentClass || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-compass"></i>
                </div>
                <div className="item-content">
                  <strong>Preferred Stream</strong>
                  <p>{profileData.preferredStream || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-star"></i>
                </div>
                <div className="item-content">
                  <strong>Interests</strong>
                  <p>{profileData.interests || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-bullseye"></i>
                </div>
                <div className="item-content">
                  <strong>Short-Term Goal</strong>
                  <p>{profileData.shortTermGoal || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-rocket"></i>
                </div>
                <div className="item-content">
                  <strong>Long-Term Goal</strong>
                  <p>{profileData.longTermGoal || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="profile-item">
                <div className="item-icon">
                  <i className="fas fa-university"></i>
                </div>
                <div className="item-content">
                  <strong>Target Colleges</strong>
                  <p>{profileData.targetColleges || 'Not provided'}</p>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button 
                className="profile-edit-btn"
                onClick={() => setEditMode(true)}
              >
                <i className="fas fa-edit"></i>
                Edit Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
