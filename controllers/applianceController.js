const {
  validateUserFields,
  validateApplianceFields,
  validateSerialNumber
} = require('../utils/validators');
const {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser
} = require('../models/userModel');
const {
  findApplianceBySerialNumber,
  serialNumberExists,
  createAppliance,
  updateApplianceBySerialNumber,
  deleteApplianceBySerialNumber
} = require('../models/applianceModel');

async function addAppliance(req, res) {
  try {
    const userValidation = validateUserFields(req.body);
    const applianceValidation = validateApplianceFields(req.body);

    if (!userValidation.isValid || !applianceValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors: [...userValidation.errors, ...applianceValidation.errors]
      });
    }

    if (await serialNumberExists(applianceValidation.normalized.SerialNumber)) {
      return res.status(409).json({
        success: false,
        message: 'An appliance with this serial number already exists.'
      });
    }

    let user = await findUserByEmail(userValidation.normalized.Email);

    if (!user) {
      const userId = await createUser(userValidation.normalized);
      user = await findUserById(userId);
    }

    const applianceId = await createAppliance({
      UserID: user.UserID,
      ...applianceValidation.normalized
    });

    return res.status(201).json({
      success: true,
      message: 'Appliance added successfully.',
      applianceId
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to add appliance.',
      error: error.message
    });
  }
}

async function searchAppliance(req, res) {
  try {
    const serialValidation = validateSerialNumber(req.query.serialNumber);

    if (!serialValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Serial number is required for search.'
      });
    }

    const appliance = await findApplianceBySerialNumber(serialValidation.serialNumber);

    if (!appliance) {
      return res.status(404).json({
        success: false,
        message: 'No matching appliance found.'
      });
    }

    return res.json({
      success: true,
      message: 'Appliance found.',
      data: appliance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to search appliance.',
      error: error.message
    });
  }
}

async function updateAppliance(req, res) {
  try {
    const currentSerialValidation = validateSerialNumber(req.body.currentSerialNumber || req.body.SerialNumber);
    const userValidation = validateUserFields(req.body);
    const applianceValidation = validateApplianceFields(req.body);

    if (!currentSerialValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Current serial number is required for update.'
      });
    }

    if (!userValidation.isValid || !applianceValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors: [...userValidation.errors, ...applianceValidation.errors]
      });
    }

    const existingAppliance = await findApplianceBySerialNumber(currentSerialValidation.serialNumber);

    if (!existingAppliance) {
      return res.status(404).json({
        success: false,
        message: 'No matching appliance found to update.'
      });
    }

    if (
      applianceValidation.normalized.SerialNumber !== currentSerialValidation.serialNumber &&
      await serialNumberExists(applianceValidation.normalized.SerialNumber)
    ) {
      return res.status(409).json({
        success: false,
        message: 'The new serial number is already in use.'
      });
    }

    await updateUser(existingAppliance.UserID, userValidation.normalized);
    await updateApplianceBySerialNumber(currentSerialValidation.serialNumber, applianceValidation.normalized);

    return res.json({
      success: true,
      message: 'Appliance and user details updated successfully.'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to update appliance.',
      error: error.message
    });
  }
}

async function deleteAppliance(req, res) {
  try {
    const serialValidation = validateSerialNumber(req.body.serialNumber || req.body.SerialNumber);

    if (!serialValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Serial number is required for deletion.'
      });
    }

    const deleted = await deleteApplianceBySerialNumber(serialValidation.serialNumber);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'No matching appliance found to delete.'
      });
    }

    return res.json({
      success: true,
      message: 'Appliance deleted successfully.'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to delete appliance.',
      error: error.message
    });
  }
}

module.exports = {
  addAppliance,
  searchAppliance,
  updateAppliance,
  deleteAppliance
};