//-------------------------------------------------------------------------
import AppResult from '@models/models/AppResult'
//-------------------------------------------------------------------------
const apiRoot = import.meta.env.VITE_API_URL;
const httpHeaders = { "Content-Type": "application/json", "Access-Control-Allow-Origin": '*' };
//-------------------------------------------------------------------------
export default {
  
  app: {
    authenticated: async () => apiRequest(`${apiRoot}/authenticated`),
    login: async (req) => apiRequest(`${apiRoot}/auth`, 'POST', req),
    logout: async () => apiRequest(`${apiRoot}/logout`),
    register: async (req) => apiRequest(`${apiRoot}/register`, 'POST', req),
    recovery: async (req) => apiRequest(`${apiRoot}/recovery`, 'POST', req),
    //oauthGoogle: async (req) => apiRequest(`${apiRoot}/oauth-google`, 'POST', req),
    setPassword: async (req) => apiRequest(`${apiRoot}/set-useraccount-password`, 'POST', req)
  },

  confirmationCodes: {
    get: async (code) => apiRequest(`${apiRoot}/confirmation-code/${code}`),
  },

  userAccounts: {
    activate: async (req) => apiRequest(`${apiRoot}/activate-account`, 'POST', req),
    list: async () => apiRequest(`${apiRoot}/user-accounts`),
  },


  //==================
  utils: {
    dbConnect: async () => apiRequest(`${apiRoot}/database/connect`),
    dbSetup: async (req) => apiRequest(`${apiRoot}/database/setup`, 'POST', req),
    ping: async () => apiRequest(`${apiRoot}/ping`)
  }

}
//-------------------------------------------------------------------------
async function apiRequest(url, method, body) {
  method = method || 'GET'; body = body || null;
  let json = body ? JSON.stringify(body) : null;
  let response = await fetch(url, { method: method, body: json, headers: httpHeaders, credentials: "include" });

  // retry 
  if (response.status === 401) {
    await fetch(`${apiRoot}/refresh`, { method: "GET", credentials: "include" });
    response = await fetch(url, { method: method, body: json, headers: httpHeaders, credentials: "include" });
  }

  return await response.json();
}
//-------------------------------------------------------------------------
async function uploadFile(url, file, meta) {  
  const form = new FormData();
  form.append("file", file);
  for(const prop in meta) {
    form.append(prop, meta[prop]);
  };
  const res = await fetch(url, {
    method: "POST",
    body: form
  });
  return res.json();
}
//-------------------------------------------------------------------------
