const db = require('../config/db');

async function findApplianceBySerialNumber(serialNumber) {
  const [rows] = await db.execute(
    `SELECT a.ApplianceID, a.UserID, a.ApplianceType, a.Brand, a.ModelNumber, a.SerialNumber, a.PurchaseDate, a.WarrantyExpirationDate, a.Cost,
            u.FirstName, u.LastName, u.Address, u.Mobile, u.Email, u.Eircode
     FROM Appliances a
     INNER JOIN Users u ON a.UserID = u.UserID
     WHERE a.SerialNumber = ?`,
    [serialNumber]
  );

  return rows[0] || null;
}

async function serialNumberExists(serialNumber) {
  const [rows] = await db.execute('SELECT ApplianceID FROM Appliances WHERE SerialNumber = ?', [serialNumber]);
  return rows.length > 0;
}

async function createAppliance(appliance) {
  const [result] = await db.execute(
    `INSERT INTO Appliances (UserID, ApplianceType, Brand, ModelNumber, SerialNumber, PurchaseDate, WarrantyExpirationDate, Cost)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      appliance.UserID,
      appliance.ApplianceType,
      appliance.Brand,
      appliance.ModelNumber,
      appliance.SerialNumber,
      appliance.PurchaseDate,
      appliance.WarrantyExpirationDate,
      appliance.Cost
    ]
  );

  return result.insertId;
}

async function updateApplianceBySerialNumber(currentSerialNumber, appliance) {
  await db.execute(
    `UPDATE Appliances
     SET ApplianceType = ?, Brand = ?, ModelNumber = ?, SerialNumber = ?, PurchaseDate = ?, WarrantyExpirationDate = ?, Cost = ?
     WHERE SerialNumber = ?`,
    [
      appliance.ApplianceType,
      appliance.Brand,
      appliance.ModelNumber,
      appliance.SerialNumber,
      appliance.PurchaseDate,
      appliance.WarrantyExpirationDate,
      appliance.Cost,
      currentSerialNumber
    ]
  );
}

async function deleteApplianceBySerialNumber(serialNumber) {
  const [result] = await db.execute('DELETE FROM Appliances WHERE SerialNumber = ?', [serialNumber]);
  return result.affectedRows > 0;
}

module.exports = {
  findApplianceBySerialNumber,
  serialNumberExists,
  createAppliance,
  updateApplianceBySerialNumber,
  deleteApplianceBySerialNumber
};