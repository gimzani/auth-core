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
//----------------------------------------------------------
const router = useRouter();
const toasts = useToasts();
//----------------------------------------------------------
const isSuccess = ref(false);
//----------------------------------------------------------
async function confirmCode(code) {
  debugger
  let res = await api.confirmationCodes.get(code);
  if(res.success) {
    let activationRes = await api.userAccounts.activate({ userAccountId: res.data.userAccountId});
    if(activationRes.success) {
      toasts.success(activationRes.message);
      isSuccess.value = true;
      setTimeout(() => {  // delay for 'effect'
        goHome();
      }, 2000);
    }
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
      title="Confirmation Code"
      @submit="confirmCode"
    >
      <div class="alert alert-info">
        Please enter your confirmation code from your email here:
      </div>
    </ConfirmationCodeForm>
    <div class="alert alert-success w-100" v-if="isSuccess">
      <strong>Account Activation suceesssful!</strong> 
      <p>
        <em>Navigating to login...</em>       
      </p>
    </div>
  </div>
</div>
</template>
