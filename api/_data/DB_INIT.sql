-- -----------------------------------------------------
-- INITIALIZE systemdata values
-- -----------------------------------------------------
INSERT INTO `authcore`.`systemdata`
 (dataItemKey, dataItemLabel, dataItemValue)
 VALUES ('SYSTEM', 'APPNAME', 'authcore');

-- -----------------------------------------------------
-- INITIALIZE permission values
-- -----------------------------------------------------
INSERT INTO `authcore`.`permission` 
 (permissionName, permissionLabel) 
 VALUES ('ADMIN_APP', 'Admin Application'),
 ('ADMIN_USERS', 'User Admin'),
 ('USER', 'User');

-- -----------------------------------------------------
-- INITIALIZE ADMIN useraccount
-- -----------------------------------------------------
INSERT INTO `authcore`.`useraccount`
 (code, username, password, permissions)
 VALUES ('SYSTEM', 'USERNAME', 'PASSWORD', 'ADMIN_APP');

-- -----------------------------------------------------
-- INITIALIZE ADMIN userprofile
-- -----------------------------------------------------
INSERT INTO `authcore`.`userprofile`
 (userAccountId, firstName, lastName)
 VALUES (LAST_INSERT_ID(), 'FIRSTNAME', 'LASTNAME');
