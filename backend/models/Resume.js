const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  template: { type: String, default: 'modern' },
  personalInfo: {
    fullName: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    summary: { type: String, default: '' }
  },
  education: [{
    institution: { type: String },
    degree: { type: String },
    startDate: { type: String },
    endDate: { type: String },
    percentage: { type: String },
    description: { type: String }
  }],
  experience: [{
    company: { type: String },
    position: { type: String },
    startDate: { type: String },
    endDate: { type: String },
    description: { type: String }
  }],
  skills: [{ type: String }],
  projects: [{
    title: { type: String },
    link: { type: String },
    description: { type: String }
  }],
  certifications: [{
    title: { type: String },
    platform: { type: String },
    link: { type: String },
    date: { type: String }
  }],
  coCurricularActivities: [{ type: String }],
  achievements: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
