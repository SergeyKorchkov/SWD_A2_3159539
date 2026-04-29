// Shared validation patterns keep the server-side checks consistent and easy to audit.

// Accepts names with letters, spaces, apostrophes, and hyphens.
const namePattern = /^[A-Za-z]+(?:[ '\-][A-Za-z]+)*$/;

// Accepts common email addresses with a single @ and a domain suffix.
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// Accepts Irish and international-style mobile numbers with an optional leading + and 7 to 15 digits.
const phonePattern = /^\+?[0-9]{7,15}$/;

// Accepts valid Eircode format: routing key, optional space, and unique identifier.
const eircodePattern = /^[A-Za-z][0-9]{2}\s?[A-Za-z0-9]{4}$/i;

// Accepts appliance serial numbers made of letters, numbers, hyphens, and underscores.
const serialPattern = /^[A-Za-z0-9_-]{3,40}$/;

// Accepts appliance types made of letters, numbers, spaces, hyphens, and ampersands.
const applianceTypePattern = /^[A-Za-z0-9&'\- ]{2,50}$/;

// Accepts model numbers and brands with letters, numbers, spaces, dots, hyphens, and slashes.
const textCodePattern = /^[A-Za-z0-9./'\- ]{1,50}$/;

function normalizeString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidDate(value) {
  if (!value) {
    return false;
  }

  const parsedDate = new Date(value);
  return !Number.isNaN(parsedDate.getTime());
}

function validateUserFields(user) {
  const errors = [];
  const firstName = normalizeString(user.FirstName);
  const lastName = normalizeString(user.LastName);
  const address = normalizeString(user.Address);
  const mobile = normalizeString(user.Mobile);
  const email = normalizeString(user.Email);
  const eircode = normalizeString(user.Eircode);

  if (!firstName || !namePattern.test(firstName)) {
    errors.push('First name is required and must contain only letters, spaces, apostrophes, or hyphens.');
  }

  if (!lastName || !namePattern.test(lastName)) {
    errors.push('Last name is required and must contain only letters, spaces, apostrophes, or hyphens.');
  }

  if (!address || address.length < 5) {
    errors.push('Address is required and must be at least 5 characters long.');
  }

  if (!mobile || !phonePattern.test(mobile)) {
    errors.push('Mobile number is required and must contain 7 to 15 digits with an optional leading +.');
  }

  if (!email || !emailPattern.test(email)) {
    errors.push('Email is required and must be a valid email address.');
  }

  if (!eircode || !eircodePattern.test(eircode)) {
    errors.push('Eircode is required and must match the Irish Eircode format.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalized: { FirstName: firstName, LastName: lastName, Address: address, Mobile: mobile, Email: email, Eircode: eircode }
  };
}

function validateApplianceFields(appliance) {
  const errors = [];
  const applianceType = normalizeString(appliance.ApplianceType);
  const brand = normalizeString(appliance.Brand);
  const modelNumber = normalizeString(appliance.ModelNumber);
  const serialNumber = normalizeString(appliance.SerialNumber);
  const purchaseDate = normalizeString(appliance.PurchaseDate);
  const warrantyExpirationDate = normalizeString(appliance.WarrantyExpirationDate);
  const cost = Number(appliance.Cost);

  if (!applianceType || !applianceTypePattern.test(applianceType)) {
    errors.push('Appliance type is required and must contain valid characters.');
  }

  if (!brand || !textCodePattern.test(brand)) {
    errors.push('Brand is required and must contain valid characters.');
  }

  if (!modelNumber || !textCodePattern.test(modelNumber)) {
    errors.push('Model number is required and must contain valid characters.');
  }

  if (!serialNumber || !serialPattern.test(serialNumber)) {
    errors.push('Serial number is required and must be 3 to 40 characters using letters, numbers, underscores, or hyphens.');
  }

  if (!isValidDate(purchaseDate)) {
    errors.push('Purchase date is required and must be a valid date.');
  }

  if (!isValidDate(warrantyExpirationDate)) {
    errors.push('Warranty expiration date is required and must be a valid date.');
  }

  if (!Number.isFinite(cost) || cost < 0) {
    errors.push('Cost is required and must be a non-negative number.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    normalized: {
      ApplianceType: applianceType,
      Brand: brand,
      ModelNumber: modelNumber,
      SerialNumber: serialNumber,
      PurchaseDate: purchaseDate,
      WarrantyExpirationDate: warrantyExpirationDate,
      Cost: cost
    }
  };
}

function validateSerialNumber(serialNumber) {
  const normalizedSerial = normalizeString(serialNumber);

  return {
    isValid: Boolean(normalizedSerial) && serialPattern.test(normalizedSerial),
    serialNumber: normalizedSerial
  };
}

module.exports = {
  validateUserFields,
  validateApplianceFields,
  validateSerialNumber
};