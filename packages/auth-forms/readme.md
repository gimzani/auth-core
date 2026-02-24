# AUTH FORMS

Relies on RegleJS

```
npm i @regle/core @regle/rules
```

These forms also assume an "email regitration" flow.

### Components

* ConfirmationCodeForm
* ForgotPasswordForm
* LoginForm
* PermissionForm
* RegistrationForm
* RoleForm

### Environment Vars

Be sure to set the following env vars

```
VITE_ALLOW_REGISTRATION=true
VITE_CONFIRMATION_EXPIRE_TIME=30
VITE_RECOVERY_EXPIRE_TIME=30
```