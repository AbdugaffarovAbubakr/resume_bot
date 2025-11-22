import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  chatId: { type: Number, required: true },
  currentStep: { type: Number, default: 0 },

  fullName: String,
  position: String,
  email: String,
  phone: String,
  skills: String,
  experience: String,
  education: String,
  certificates: String,
  languages: String,
  additional: String,
});

export default mongoose.model("Resume", resumeSchema);
