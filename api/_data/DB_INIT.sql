-- -----------------------------------------------------
-- INITIALIZE systemdata values
-- -----------------------------------------------------
INSERT INTO `authcore`.`systemdata`
 (dataItemKey, dataItemLabel, dataItemValue)
 VALUES ('SYSTEM', 'APPNAME', 'APPLICATIONNAME');

-- -----------------------------------------------------
-- INITIALIZE permission values
-- -----------------------------------------------------
INSERT INTO `authcore`.`permissions` 
 (permissionName, permissionLabel) 
 VALUES ('ADMIN_APP', 'Administer Application'),
 ('ADMIN_USERS', 'User Admin'),
 ('USER', 'User');

-- -----------------------------------------------------
-- INITIALIZE ADMIN useraccount
-- -----------------------------------------------------
INSERT INTO `authcore`.`useraccounts`
 (userAccountCode, emailAddress, password, permissions)
 VALUES ('ADMINCODE', 'EMAILADDRESS', 'PASSWORD', 'ADMIN_APP');

-- -----------------------------------------------------
SET @userAccountId = LAST_INSERT_ID();

-- -----------------------------------------------------
-- INITIALIZE ADMIN userprofile
-- -----------------------------------------------------
INSERT INTO `authcore`.`userprofiles`
 (userAccountId, firstName, lastName, isDefault)
 VALUES (@userAccountId, 'FIRSTNAME', 'LASTNAME', 1);

-- -----------------------------------------------------
-- INITIALIZE ADMIN ACCOUNT confirmationcode
-- -----------------------------------------------------
INSERT INTO `authcore`.`confirmationcodes`
 (userAccountId, code, expires)
 VALUES (@userAccountId, '456789', DATE_ADD(NOW(), INTERVAL 1 HOUR));
