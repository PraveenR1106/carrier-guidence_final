import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import '../styles/enhanced.css';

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

  if (loading && !profileData) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading profile...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="shadow">
        <Card.Header className="bg-primary text-white">
          <h2 className="mb-0">Your Profile</h2>
        </Card.Header>
        <Card.Body>
          {message && (
            <Alert variant={messageType === "success" ? "success" : "danger"}>
              {message}
            </Alert>
          )}

          {editMode || !profileData ? (
            <Form onSubmit={handleSubmit}>
              <h4>Personal Information</h4>
              
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  disabled={true}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled={true}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location (City, State)</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                />
              </Form.Group>

              <h4 className="mt-4">Education & Career</h4>

              <Form.Group className="mb-3">
                <Form.Label>Current Education Level</Form.Label>
                <Form.Select
                  name="educationLevel"
                  value={formData.educationLevel}
                  onChange={handleChange}
                >
                  <option value="">Select Education Level</option>
                  <option value="10th">10th Standard</option>
                  <option value="12th">12th Standard</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="postgraduate">Postgraduate</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Current Class/Year</Form.Label>
                <Form.Control
                  type="text"
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Preferred Stream/Field</Form.Label>
                <Form.Control
                  type="text"
                  name="preferredStream"
                  value={formData.preferredStream}
                  onChange={handleChange}
                />
              </Form.Group>

              <h4 className="mt-4">Interests & Goals</h4>

              <Form.Group className="mb-3">
                <Form.Label>Interests & Hobbies</Form.Label>
                <Form.Control
                  type="text"
                  name="interests"
                  value={formData.interests}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Short-Term Goal (1-2 years)</Form.Label>
                <Form.Control
                  type="text"
                  name="shortTermGoal"
                  value={formData.shortTermGoal}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Long-Term Goal (5+ years)</Form.Label>
                <Form.Control
                  type="text"
                  name="longTermGoal"
                  value={formData.longTermGoal}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Target Colleges/Universities</Form.Label>
                <Form.Control
                  type="text"
                  name="targetColleges"
                  value={formData.targetColleges}
                  onChange={handleChange}
                />
              </Form.Group>

              <Button 
                variant="primary" 
                type="submit" 
                disabled={loading}
                className="w-100"
              >
                {loading ? 'Saving Profile...' : (profileData ? 'Update Profile' : 'Save Profile')}
              </Button>
            </Form>
          ) : (
            <div>
              <h4>Profile Complete</h4>
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Phone:</strong> {profileData.phone || 'Not provided'}</p>
                  <p><strong>Date of Birth:</strong> {profileData.dob || 'Not provided'}</p>
                  <p><strong>Location:</strong> {profileData.location || 'Not provided'}</p>
                  <p><strong>Education Level:</strong> {profileData.educationLevel || 'Not provided'}</p>
                  <p><strong>Current Class:</strong> {profileData.studentClass || 'Not provided'}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Preferred Stream:</strong> {profileData.preferredStream || 'Not provided'}</p>
                  <p><strong>Interests:</strong> {profileData.interests || 'Not provided'}</p>
                  <p><strong>Short-Term Goal:</strong> {profileData.shortTermGoal || 'Not provided'}</p>
                  <p><strong>Long-Term Goal:</strong> {profileData.longTermGoal || 'Not provided'}</p>
                  <p><strong>Target Colleges:</strong> {profileData.targetColleges || 'Not provided'}</p>
                </div>
              </div>
              <Button 
                variant="outline-primary"
                onClick={() => setEditMode(true)}
                className="mt-3"
              >
                Edit Profile
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Profile;
