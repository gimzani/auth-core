//---------------------------------------------------
import AuthenticationApi from './apis/AuthenticationApi.js'
import ConfirmationCodesApi from './apis/ConfirmationCodesApi.js'
import DatabaseApi from './apis/DatabaseApi.js';
import UserAccountsApi from './apis/UserAccountsApi.js';

//---------------------------------------------------  routes
export function initializeRoutes(app, router) {
  app.use('/api', AuthenticationApi.init(router));
  app.use('/api', ConfirmationCodesApi.init(router));
  app.use('/api', DatabaseApi.init(router));
  app.use('/api', UserAccountsApi.init(router));
}