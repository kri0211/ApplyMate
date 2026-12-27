const mongoose = require('mongoose');

/**
 * Mongoose schema for a job/internship application.
 * Fields follow the project requirements:
 * company (required), role (required), location, jobType, applicationDate,
 * status, jobLink, notes.
 */
const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    location: {
      type: String,
      default: '',
    },
    jobType: {
      type: String,
      enum: {
        values: ['Internship', 'Full-time', 'Part-time'],
        message: 'jobType must be one of Internship, Full-time or Part-time',
      },
      default: 'Internship',
    },
    applicationDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: {
        values: ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'],
        message: 'status must be one of Applied, Assessment, Interview, Selected or Rejected',
      },
      default: 'Applied',
    },
    jobLink: {
      type: String,
      default: '',
      trim: true,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
