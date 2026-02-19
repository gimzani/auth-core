
export const userInfoSelect = `
select 
  ua.userAccountId,
  up.nameLast,
  up.nameFirst,
  ua.userAccountCode,
  ua.planCode,
  ua.emailAddress,
  ua.isActive,
  ua.loginCount,
  ua.lastLogin,
  ua.dateCreated,
  ua.dateUpdated
FROM swiftfollowup.useraccounts as ua 
INNER JOIN swiftfollowup.userprofiles as up on ua.userAccountId=up.userAccountId `;


export const userInfoPlanSelect = `
select 
    ua.userAccountId,
    ua.userAccountCode,
    ua.emailAddress,
    ua.planCode,
    ua.loginCount,
    ua.lastLogin,
    up.nameFirst,
    up.nameLast,
    up.nameMiddle,
    up.nameTitle,
    up.nameSuffix,    
    up.company,
    up.jobTitle,
    up.webAddress,
    up.mobileNumber,
    up.avatarUrl,
    up.preferences,
    p.permissions
  from useraccounts as ua 
  inner join userprofiles as up on up.userAccountId = ua.userAccountId 
  inner join plans as p on ua.planCode = p.planCode `;