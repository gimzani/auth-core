<script setup>
//----------------------------------------------------------
import { reactive, ref } from 'vue'
import { useRegle } from '@regle/core';
import { required, email, withMessage, sameAs } from '@regle/rules';
//----------------------------------------------------------
const props = defineProps({});
const emit = defineEmits(['submit','form-error']);
//----------------------------------------------------------
const formData = reactive({appName: null, firstName: null, lastName: null, emailAddress: null, password: null, passwordConfirm: null });
const { r$ } = useRegle(formData,  { 
  appName: { 
    required: withMessage(required, 'Please enter the App Name.'), 
  },
  firstName: { 
    required: withMessage(required, 'Please enter your First Name.'), 
  },
  lastName: { 
    required: withMessage(required, 'Please enter your Last Name.'), 
  },
  emailAddress: { 
    required: withMessage(required, 'Please enter your email address.'), 
    email: withMessage(email, 'Please enter a valid email.'), 
  },
  password: { 
    required: withMessage(required, 'Please enter your password.'), 
  },
  passwordConfirm: { 
    required: withMessage(required, 'Please confirm your password.'), 
    sameAs: withMessage(sameAs(() => formData.password), 'Passwords must match.')
  }
})
//----------------------------------------------------------
async function runSetup() {
  const { valid, errors, data } = await r$.$validate();
  if(valid) {
    emit('submit', {
      appName: data.appName,
      firstName: data.firstName,
      LastName: data.lastName,
      emailAddress: data.emailAddress,
      password: data.password
    });
    emit('form-error', null);
  } else {
    emit('form-error', errors);
  }  
}
//----------------------------------------------------------
</script>
<template>
<div class="app-setup card card-body">

  <h1 class="h3">App Setup</h1>
  <div class="form-group mt-2">
    <label>App Name</label>
    <input type="text" v-model="r$.$value.appName" :class="{'invalid': r$.appName.$error}" />
    <small class="form-group-error" v-if="r$.appName.$error">{{r$.$errors.appName[0]}}</small>
  </div>

  <h2 class="h4">Admin Account</h2>

  <div class="form-group">
    <label>Email Address</label>
    <input type="text" v-model="r$.$value.emailAddress" :class="{'invalid': r$.emailAddress.$error}" />
    <small class="form-group-error" v-if="r$.emailAddress.$error">{{r$.$errors.emailAddress[0]}}</small>
  </div>

  <div class="row g-2">
    <div class="col-sm-6">
      <div class="form-group">
        <label>First Name</label>
        <input type="text" v-model="r$.$value.firstName" :class="{'invalid': r$.firstName.$error}" />
        <small class="form-group-error" v-if="r$.firstName.$error">{{r$.$errors.firstName[0]}}</small>
      </div>
    </div>
    <div class="col-sm-6">
      <div class="form-group">
        <label>Last Name</label>
        <input type="text" v-model="r$.$value.lastName" :class="{'invalid': r$.lastName.$error}" />
        <small class="form-group-error" v-if="r$.lastName.$error">{{r$.$errors.lastName[0]}}</small>
      </div>
    </div>
  </div>
         
  <div class="row g-2">
    <div class="col-sm-6">
      <div class="form-group">
        <label>Password</label>
        <input type="password" v-model="r$.$value.password" :class="{'invalid': r$.password.$error}" />
        <small class="form-group-error" v-if="r$.password.$error">{{r$.$errors.password[0]}}</small>
      </div>
    </div>
    <div class="col-sm-6">
      <div class="form-group">
        <label>Confirm Password</label>
        <input type="password" v-model="r$.$value.passwordConfirm" :class="{'invalid': r$.passwordConfirm.$error}" />
        <small class="form-group-error" v-if="r$.passwordConfirm.$error">{{r$.$errors.passwordConfirm[0]}}</small>
      </div>      
    </div>
  </div>

  <div class="pt-3">
    <button class="btn btn-primary btn-block" @click="runSetup">Setup</button>
  </div>

</div>
</template>

<style lang="scss" scoped>
.app-setup {
  width: 95vw;
}
@media screen and (min-width: 600px) {
  .app-setup {
    width: 500px;
  }
}
</style>