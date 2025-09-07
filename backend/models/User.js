import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    phone: { type: String },
    dob: { type: Date },
    location: { type: String },
    educationLevel: { type: String },
    studentClass: { type: String },
    interests: { type: String },
    preferredStream: { type: String },
    shortTermGoal: { type: String },
    longTermGoal: { type: String },
    targetColleges: { type: String },
    profileCompleted: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);
export default User;
