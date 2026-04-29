-- MySQL dump for Household Appliance Inventory System
-- This file contains the schema and a small sample dataset.

CREATE DATABASE IF NOT EXISTS household_appliance_inventory;
USE household_appliance_inventory;

DROP TABLE IF EXISTS Appliances;
DROP TABLE IF EXISTS Users;

CREATE TABLE Users (
  UserID INT NOT NULL AUTO_INCREMENT,
  FirstName VARCHAR(50) NOT NULL,
  LastName VARCHAR(50) NOT NULL,
  Address VARCHAR(255) NOT NULL,
  Mobile VARCHAR(20) NOT NULL,
  Email VARCHAR(100) NOT NULL,
  Eircode VARCHAR(8) NOT NULL,
  PRIMARY KEY (UserID)
);

CREATE TABLE Appliances (
  ApplianceID INT NOT NULL AUTO_INCREMENT,
  UserID INT NOT NULL,
  ApplianceType VARCHAR(50) NOT NULL,
  Brand VARCHAR(50) NOT NULL,
  ModelNumber VARCHAR(50) NOT NULL,
  SerialNumber VARCHAR(40) NOT NULL,
  PurchaseDate DATE NOT NULL,
  WarrantyExpirationDate DATE NOT NULL,
  Cost DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (ApplianceID),
  UNIQUE KEY uq_appliances_serialnumber (SerialNumber),
  CONSTRAINT fk_appliances_users
    FOREIGN KEY (UserID)
    REFERENCES Users (UserID)
    ON UPDATE CASCADE
    ON DELETE CASCADE
);

INSERT INTO Users (UserID, FirstName, LastName, Address, Mobile, Email, Eircode) VALUES
(1, 'Aisling', 'Murphy', '12 Main Street, Dublin', '+353871234567', 'aisling.murphy@example.com', 'D02X285'),
(2, 'Cian', 'OBrien', '44 River Road, Cork', '+353861112223', 'cian.obrien@example.com', 'T12ABCD');

INSERT INTO Appliances (ApplianceID, UserID, ApplianceType, Brand, ModelNumber, SerialNumber, PurchaseDate, WarrantyExpirationDate, Cost) VALUES
(1, 1, 'Refrigerator', 'Samsung', 'RF65A90', 'SN-2026-001', '2025-03-15', '2028-03-15', 1199.99),
(2, 2, 'Washing Machine', 'Bosch', 'WAT28401', 'SN-2026-002', '2024-11-20', '2027-11-20', 699.00);