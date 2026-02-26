
export const userInfoSelect = `
select 
  ua.userAccountId,
  up.lastName,
  up.firstName,
  ua.userAccountCode,
  ua.emailAddress,
  ua.isActive,
  ua.loginCount,
  ua.lastLogin,
  ua.dateCreated,
  ua.dateUpdated 
FROM useraccounts as ua 
INNER JOIN userprofiles as up on ua.userAccountId=up.userAccountId 
ORDER BY up.lastName DESC `;


export const userInfoPlanSelect = `
select 
    ua.userAccountId,
    ua.userAccountCode,
    ua.emailAddress,
    ua.loginCount,
    ua.lastLogin,
    up.firstName,
    up.lastName,
    up.middleName,
    up.title,
    up.suffix,    
    up.company,
    up.jobTitle,
    up.webAddress,
    up.mobileNumber,
    up.avatarUrl,
    up.preferences 
FROM useraccounts as ua 
INNER JOIN userprofiles as up on up.userAccountId = ua.userAccountId 
ORDER BY up.lastName DESC `;