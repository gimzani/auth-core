-- -----------------------------------------------------
-- INITIALIZE systemdata values
-- -----------------------------------------------------
INSERT INTO `authcore`.`systemdata`
 (dataItemKey, dataItemLabel, dataItemValue)
 VALUES ('SYSTEM', 'APPNAME', 'APPLICATIONNAME');

-- -----------------------------------------------------
-- INITIALIZE permission values
-- -----------------------------------------------------
INSERT INTO `authcore`.`permission` 
 (permissionName, permissionLabel) 
 VALUES ('ADMIN_APP', 'Administer Application'),
 ('ADMIN_USERS', 'User Admin'),
 ('USER', 'User');

-- -----------------------------------------------------
-- INITIALIZE ADMIN useraccount
-- -----------------------------------------------------
INSERT INTO `authcore`.`useraccount`
 (code, emailAddress, password, permissions)
 VALUES ('ADMINCODE', 'EMAILADDRESS', 'PASSWORD', 'ADMIN_APP');

-- -----------------------------------------------------
-- INITIALIZE ADMIN userprofile
-- -----------------------------------------------------
INSERT INTO `authcore`.`userprofile`
 (userAccountId, firstName, lastName, isDefault)
 VALUES (LAST_INSERT_ID(), 'FIRSTNAME', 'LASTNAME', 1);
