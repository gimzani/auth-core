<script setup>
//----------------------------------------------------------
import { ref } from 'vue'
import { ROUTES } from 'src/code/enums.js';
import { useRouter } from 'vue-router';
import { useToasts } from '@vue-library/dialogs/useToasts.js'
//----------------------------------------------------------
import api from 'src/code/app/serverApis.js'
//----------------------------------------------------------
import ConfirmationCodeForm from '@vue-library/auth-forms/ConfirmationCodeForm.vue';
import SetPasswordForm from '@vue-library/auth-forms/SetPasswordForm.vue';
//----------------------------------------------------------
const router = useRouter();
const toasts = useToasts();
//----------------------------------------------------------
const viewForm = ref('confirmation');
const userAccountId = ref(null);
//----------------------------------------------------------
async function confirmCode(code) {
  let res = await api.confirmationCodes.get(code);
  if(res.success) {
    userAccountId.value = res.data.userAccountId;
    toasts.success(res.message);
    viewForm.value='set-password';    
  } else {
    toasts.error(res.message);
  }
}
//----------------------------------------------------------
async function setPassword(req) {
  let res = await api.app.setPassword({
    userAccountId:userAccountId.value,
    password: req.password
  });
  if(res.success) {
    toasts.success(res.message);
    setTimeout(() => { // pause for effect
      goHome();
    }, 1500);
  } else {
    toasts.error(res.message);
  }
}
//----------------------------------------------------------
function goHome() {
  router.push({name: ROUTES.AUTH});
}
//----------------------------------------------------------
</script>
<template>

<div class="auth-page">
  <div class="auth-container">

    <ConfirmationCodeForm
      v-if="viewForm==='confirmation'"
      title="Account Recovery Code"
      @submit="confirmCode"
    >
      <div class="alert alert-info">
        Please enter your recovery code from your email here:
      </div>
    </ConfirmationCodeForm>

    <SetPasswordForm 
      v-if="viewForm==='set-password'"
      @submit="setPassword" />
      
  </div>
</div>
</template>