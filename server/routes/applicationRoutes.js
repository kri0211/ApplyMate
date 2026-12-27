const express = require('express');
const router = express.Router();
const {
  listApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

/**
 * Mounts all application routes under /api/applications.
 *
 * GET    /api/applications       - view all applications
 * GET    /api/applications/:id   - view one application
 * POST   /api/applications       - add a new application
 * PUT    /api/applications/:id   - update an application
 * DELETE /api/applications/:id   - delete an application
 */
router.get('/', listApplications);
router.get('/:id', getApplication);
router.post('/', createApplication);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;
