const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    summary: { type: String, required: true },
    location: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    availability: { type: String, required: true },
    resumeUrl: { type: String, default: '/resume.pdf' },
    socialLinks: [{ label: String, url: String }],
    experiences: [
      {
        company: String,
        role: String,
        duration: String,
        highlights: [String],
      },
    ],
    education: [
      {
        institution: String,
        degree: String,
        duration: String,
        details: String,
      },
    ],
    skills: [
      {
        title: String,
        skills: [String],
      },
    ],
    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        projectUrl: String,
        repositoryUrl: String,
      },
    ],
    settings: {
      darkModeDefault: { type: Boolean, default: false },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Profile', profileSchema);
