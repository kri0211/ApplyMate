const Application = require('../models/Application');

/**
 * Small helpers to create errors with an HTTP status code.
 */
const badRequest = (message) => {
  const err = new Error(message);
  err.statusCode = 400;
  return err;
};

const notFound = (id) => {
  const err = new Error(`Application with id ${id} not found`);
  err.statusCode = 404;
  return err;
};

const isValidObjectId = (id) => {
  try {
    // eslint-disable-next-line no-undef
    return require('mongoose').Types.ObjectId.isValid(id);
  } catch (e) {
    return false;
  }
};

const JOB_TYPES = ['Internship', 'Full-time', 'Part-time'];
const STATUSES = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'];

/**
 * Validates the fields of an application.
 * If partial is true, only fields that are present are validated.
 */
const validateApplication = (data, { partial = false } = {}) => {
  const errors = [];

  if (!partial || data.company !== undefined) {
    if (typeof data.company !== 'string' || data.company.trim() === '') {
      errors.push('Company is required');
    }
  }

  if (!partial || data.role !== undefined) {
    if (typeof data.role !== 'string' || data.role.trim() === '') {
      errors.push('Role is required');
    }
  }

  if (data.jobType !== undefined && !JOB_TYPES.includes(data.jobType)) {
    errors.push(`jobType must be one of: ${JOB_TYPES.join(', ')}`);
  }

  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    errors.push(`status must be one of: ${STATUSES.join(', ')}`);
  }

  if (data.applicationDate !== undefined && Number.isNaN(new Date(data.applicationDate).getTime())) {
    errors.push('applicationDate must be a valid date');
  }

  return errors;
};

/**
 * Creates a new application from req.body.
 */
const createApplication = async (req, res, next) => {
  try {
    const errors = validateApplication(req.body, { partial: false });
    if (errors.length > 0) {
      return next(badRequest(errors.join(' ')));
    }
    const app = await Application.create(req.body);
    return res.status(201).json(app);
  } catch (err) {
    return next(err);
  }
};

/**
 * Lists all applications.
 */
const listApplications = async (req, res, next) => {
  try {
    const apps = await Application.find();
    return res.status(200).json(apps);
  } catch (err) {
    return next(err);
  }
};

/**
 * Gets a single application by id.
 */
const getApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return next(badRequest('Invalid application id'));
    }
    const app = await Application.findById(req.params.id);
    if (!app) {
      return next(notFound(req.params.id));
    }
    return res.status(200).json(app);
  } catch (err) {
    return next(err);
  }
};

/**
 * Updates an application by id (PUT).
 */
const updateApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return next(badRequest('Invalid application id'));
    }
    const errors = validateApplication(req.body, { partial: true });
    if (errors.length > 0) {
      return next(badRequest(errors.join(' ')));
    }
    const updates = { ...req.body };
    // Strip fields that should not be updated (id/_id etc.)
    delete updates._id;
    delete updates.__v;
    const app = await Application.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!app) {
      return next(notFound(req.params.id));
    }
    return res.status(200).json(app);
  } catch (err) {
    return next(err);
  }
};

/**
 * Deletes an application by id.
 */
const deleteApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return next(badRequest('Invalid application id'));
    }
    const app = await Application.findByIdAndDelete(req.params.id);
    if (!app) {
      return next(notFound(req.params.id));
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  listApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
};
