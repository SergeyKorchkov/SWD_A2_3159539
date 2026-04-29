const db = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await db.execute('SELECT * FROM Users WHERE Email = ?', [email]);
  return rows[0] || null;
}

async function findUserById(userId) {
  const [rows] = await db.execute('SELECT * FROM Users WHERE UserID = ?', [userId]);
  return rows[0] || null;
}

async function createUser(user) {
  const [result] = await db.execute(
    'INSERT INTO Users (FirstName, LastName, Address, Mobile, Email, Eircode) VALUES (?, ?, ?, ?, ?, ?)',
    [user.FirstName, user.LastName, user.Address, user.Mobile, user.Email, user.Eircode]
  );

  return result.insertId;
}

async function updateUser(userId, user) {
  await db.execute(
    'UPDATE Users SET FirstName = ?, LastName = ?, Address = ?, Mobile = ?, Email = ?, Eircode = ? WHERE UserID = ?',
    [user.FirstName, user.LastName, user.Address, user.Mobile, user.Email, user.Eircode, userId]
  );
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser
};