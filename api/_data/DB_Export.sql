-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema mydb
-- -----------------------------------------------------
-- -----------------------------------------------------
-- Schema authcore
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema authcore
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `authcore` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `authcore` ;

-- -----------------------------------------------------
-- Table `authcore`.`useraccounts`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `authcore`.`useraccounts` (
  `userAccountId` INT NOT NULL AUTO_INCREMENT,
  `userAccountCode` VARCHAR(16) NOT NULL,
  `emailAddress` VARCHAR(128) NOT NULL,
  `password` VARCHAR(256) NOT NULL,
  `permissions` VARCHAR(256) NOT NULL,
  `lastLogin` DATETIME NULL DEFAULT NULL,
  `loginCount` INT NOT NULL DEFAULT '0',
  `isActive` TINYINT NOT NULL DEFAULT '0',  
  `source` VARCHAR(45) NOT NULL DEFAULT 'email',
  `oauthId` VARCHAR(128) NULL DEFAULT NULL,
  `dateCreated` DATETIME NOT NULL DEFAULT now(),
  `dateUpdated` DATETIME NOT NULL DEFAULT now(),
  PRIMARY KEY (`userAccountId`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
COMMENT = 'Root data object. Every person with access has a useraccount';


-- -----------------------------------------------------
-- Table `authcore`.`confirmationcodes`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `authcore`.`confirmationcodes` (
  `userAccountId` INT NOT NULL,
  `code` VARCHAR(6) NOT NULL,
  `expires` DATETIME NOT NULL,
  PRIMARY KEY (`code`),
  UNIQUE INDEX `idx_confirmationCode_code` (`code` ASC) VISIBLE,
  INDEX `idx_confirmationCode_userAccountId` (`userAccountId` ASC) VISIBLE,
  CONSTRAINT `fk_useraccount_confirmationCode`
    FOREIGN KEY (`userAccountId`)
    REFERENCES `authcore`.`useraccounts` (`userAccountId`)
    ON DELETE CASCADE)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
COMMENT = 'Any change made to userdata must have authorization - these keys give that authoization temporarilly.  \\n  Due to the 6 digit nature of the PK, there MUST be a CRON job for regular removal of expired entries.\\n  ';


-- -----------------------------------------------------
-- Table `authcore`.`permissions`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `authcore`.`permissions` (
  `permissionName` VARCHAR(64) NOT NULL,
  `permissionLabel` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`permissionName`),
  UNIQUE INDEX `permissionName` (`permissionName` ASC) VISIBLE,
  INDEX `idx_permission_permissionName` (`permissionName` ASC) VISIBLE)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
COMMENT = 'Permissions assigned to useraccount.';


-- -----------------------------------------------------
-- Table `authcore`.`systemdata`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `authcore`.`systemdata` (
  `systemDataId` INT NOT NULL AUTO_INCREMENT,
  `dataItemKey` VARCHAR(64) NOT NULL,
  `dataItemValue` VARCHAR(64) NOT NULL,
  `dataItemLabel` VARCHAR(64) NOT NULL,
  `sortOrder` INT NOT NULL DEFAULT '0',
  `isDefault` TINYINT NOT NULL DEFAULT '0',
  PRIMARY KEY (`systemDataId`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
COMMENT = '(settings, dropdowns, enums, selections, etc.)';


-- -----------------------------------------------------
-- Table `authcore`.`userprofiles`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `authcore`.`userprofiles` (
  `userAccountId` INT NOT NULL,
  `title` VARCHAR(32) NULL DEFAULT NULL,
  `firstName` VARCHAR(64) NOT NULL,
  `middleName` VARCHAR(64) NULL DEFAULT NULL,
  `lastName` VARCHAR(64) NOT NULL,
  `suffix` VARCHAR(32) NULL DEFAULT NULL,
  `dateOfBirth` DATETIME NULL DEFAULT NULL,
  `sex` CHAR(1) NULL DEFAULT NULL,
  `ethnicity` VARCHAR(16) NULL DEFAULT NULL,
  `company` VARCHAR(128) NULL DEFAULT NULL,
  `jobTitle` VARCHAR(128) NULL DEFAULT NULL,
  `webAddress` VARCHAR(256) NULL DEFAULT NULL,
  `mobileNumber` VARCHAR(16) NULL DEFAULT NULL,
  `avatarUrl` VARCHAR(256) NULL DEFAULT NULL,
  `preferences` JSON NULL DEFAULT NULL,
  `isDefault` TINYINT NOT NULL DEFAULT '0',
  PRIMARY KEY (`userAccountId`),
  UNIQUE INDEX `idx_userprofile_userAccountId` (`userAccountId` ASC) VISIBLE,
  CONSTRAINT `fk_useraccount_to_userprofile`
    FOREIGN KEY (`userAccountId`)
    REFERENCES `authcore`.`useraccounts` (`userAccountId`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
COMMENT = 'A larger set of searchable user information.';


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
