<script setup>
//-----------------------------------------------------------------------
import { ref } from 'vue'
import { useRouter } from 'vue-router';
import { useToasts } from '@vue-library/dialogs/useToasts.js'
//-----------------------------------------------------------------------
import api from 'src/code/app/serverApis.js'
//-----------------------------------------------------------------------
import LoginForm from '@vue-library/auth-forms/LoginForm.vue';
import RegistrationForm from '@vue-library/auth-forms/RegistrationForm.vue';
import ForgotPasswordForm from '@vue-library/auth-forms/ForgotPasswordForm.vue';
//-----------------------------------------------------------------------
const LOGIN_ROUTE_NAME = "DashboardPage";
//-----------------------------------------------------------------------
const router = useRouter();
const toasts = useToasts();
//-----------------------------------------------------------------------
const allowRegistration = import.meta.env.VITE_ALLOW_REGISTRATION.toLowerCase()==='true' ? true : false;
const confirmationExpire = parseInt(import.meta.env.VITE_CONFIRMATION_EXPIRE_TIME);
const recoveryExpire = parseInt(import.meta.env.VITE_RECOVERY_EXPIRE_TIME);
//-----------------------------------------------------------------------
const viewForm = ref('login');
const showAll = ref(false);
//-----------------------------------------------------------------------
async function login(evt) {
  const res = await api.app.login(evt);
  if(res.success) {
    router.push({name: LOGIN_ROUTE_NAME});
  } else {
    toasts.error(res.message);
  }
}
//-----------------------------------------------------------------------
async function register(evt) {
  console.log(evt);
  const res = await api.app.register(evt);
  if(res.success) {
    viewForm.value='registration-success';
  } else {
    toasts.error(res.message);
  }
}
//-----------------------------------------------------------------------
async function recover(evt) {
  const res = await api.app.recovery(evt);
  if(res.success) {
    viewForm.value='recovery-sent';
  } else {
    toasts.error(res.message);
  }
}
//----------------------------------------------------------
function showError(msg) {
  if(msg) {      
    toasts.error(msg || 'An error occurred during login. Please try again.');
  }
}
//-----------------------------------------------------------------------
</script>
<template>
<div class="auth-page">
  <div class="auth-container d-flex flex-column align-items-center">

    <h1>Auth Core</h1>

    <p>Put your logo here...</p>

    <LoginForm 
      v-if="viewForm==='login' || showAll"
      registrationLabel="Register for FREE"    
      recoveryLabel="I forgot my password" 
      :registration="allowRegistration"  
      @submit="login" 
      @form-error="showError" 
      @register="viewForm='register'"
      @forgot-password="viewForm='recover'"   
    />
    
    <RegistrationForm
      v-if="viewForm==='register' || showAll" 
      loginLabel="Sign In"
      @submit="register"
      @login-request="viewForm='login'"
      @form-error="showError" 
    />

    <ForgotPasswordForm
      v-if="viewForm==='recover' || showAll"
      loginLabel="Sign In"
      @submit="recover"
      @login-request="viewForm='login'"
      @form-error="showError" 
    />

    <div class="alert alert-info" v-if="viewForm==='registration-success' || showAll">
      <h4>Almost there...</h4>
      <p>
        An email has been sent to your inbox with a confirmation code. 
        Please go to your inbox, make note of the confirmation code, 
        and click the registration link. 
      </p>
      <p>
        This will take you to a location where you can
        enter your confirmation code to activate your account. 
        Once this is done you will be able to login.
      </p>
      <p>
        <small><em>(The confirmation code will expire in {{ confirmationExpire }} minutes).</em></small>
      </p>
      <p class="text-right">
        <a href="#" @click.prevent="viewForm='login'">&lt; Back to Sign In</a>
      </p>
    </div>
    
    <div class="alert alert-info" v-if="viewForm==='recovery-sent' || showAll">
      <h4>No problem</h4>
      <p>
        An email has been sent with a recovery code link. 
      </p>
      <p>
        Please go to your inbox, make note of the recovery code, and click the link 
        provided therein. This link will take you to a location where you can enter
        your recovery code and then set your password.         
      </p>
      <p>
        <small><em>(The recovery code will expire in {{ recoveryExpire }} minutes).</em></small>
      </p>
      <p class="text-right">
        <a href="#" @click.prevent="viewForm='login'">&lt; Back to Sign In</a>
      </p>
    </div>


  </div>
</div>
</template>
