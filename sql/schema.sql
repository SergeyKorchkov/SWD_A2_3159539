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