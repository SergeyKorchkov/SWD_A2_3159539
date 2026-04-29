const express = require('express');
const {
  addAppliance,
  searchAppliance,
  updateAppliance,
  deleteAppliance
} = require('../controllers/applianceController');

const router = express.Router();

router.post('/add-appliance', addAppliance);
router.get('/search-appliance', searchAppliance);
router.put('/update-appliance', updateAppliance);
router.delete('/delete-appliance', deleteAppliance);

module.exports = router;