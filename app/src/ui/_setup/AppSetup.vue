<script setup>
//----------------------------------------------------------
import { reactive, ref } from 'vue'
import { useRegle } from '@regle/core';
import { required, email, withMessage, sameAs } from '@regle/rules';
//----------------------------------------------------------
const props = defineProps({});
const emit = defineEmits(['submit','form-error']);
//----------------------------------------------------------
const formData = reactive({ 
  applicationName: null, 
  schemaName: null,
  firstName: null, 
  lastName: null, 
  emailAddress: null, 
  password: null, 
  passwordConfirm: null, 
  setupPassword: null 
});
//----------------------------------------------------------
const { r$ } = useRegle(formData,  { 
  applicationName: { 
    required: withMessage(required, 'Please enter the App Name.'), 
  },  
  schemaName: { 
    required: withMessage(required, 'Please enter the Database Name.'), 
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
  setupPassword: { 
    required: withMessage(required, 'Please enter the setup password.'), 
  },
  password: { 
    required: withMessage(required, 'Please enter your password.'), 
  },
  passwordConfirm: { 
    required: withMessage(required, 'Please confirm your password.'), 
    sameAs: withMessage(sameAs(() => formData.password), 'Passwords must match.')
  }
});

//----------------------------------------------------------
async function runSetup() {
  const { valid, errors, data } = await r$.$validate();
  if(valid) {
    emit('submit', {
      applicationName: data.applicationName,
      schemaName: data.schemaName,
      setupPassword: data.setupPassword,
      firstName: data.firstName,
      lastName: data.lastName,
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
    <label for="applicationName">App Name</label>
    <input type="text" id="applicationName" v-model="r$.$value.applicationName" :class="{'invalid': r$.applicationName.$error}" />
    <small class="form-group-error" v-if="r$.applicationName.$error">{{r$.$errors.applicationName[0]}}</small>
  </div>

  <div class="row g-2">
    <div class="col-sm-6">
      <div class="form-group">
        <label for="schemaName">Database Name</label>
        <input type="text" id="schemaName" v-model="r$.$value.schemaName" :class="{'invalid': r$.schemaName.$error}" />
        <small class="form-group-error" v-if="r$.schemaName.$error">{{r$.$errors.schemaName[0]}}</small>
      </div>      
    </div>
    <div class="col-sm-6">
      <div class="form-group">
        <label for="setupPassword">Setup Password</label>
        <input type="text" id="setupPassword" v-model="r$.$value.setupPassword" :class="{'invalid': r$.setupPassword.$error}" />
        <small class="form-group-error" v-if="r$.setupPassword.$error">{{r$.$errors.setupPassword[0]}}</small>
      </div>
    </div>
  </div>

  <h2 class="h4">Admin Account</h2>

  <div class="form-group">
    <label for="emailAddress">Email Address</label>
    <input type="text" id="emailAddress" v-model="r$.$value.emailAddress" :class="{'invalid': r$.emailAddress.$error}" />
    <small class="form-group-error" v-if="r$.emailAddress.$error">{{r$.$errors.emailAddress[0]}}</small>
  </div>

  <div class="row g-2">
    <div class="col-sm-6">
      <div class="form-group">
        <label for="firstName">First Name</label>
        <input type="text" id="firstName" v-model="r$.$value.firstName" :class="{'invalid': r$.firstName.$error}" />
        <small class="form-group-error" v-if="r$.firstName.$error">{{r$.$errors.firstName[0]}}</small>
      </div>
    </div>
    <div class="col-sm-6">
      <div class="form-group">
        <label for="lastName">Last Name</label>
        <input type="text" id="lastName" v-model="r$.$value.lastName" :class="{'invalid': r$.lastName.$error}" />
        <small class="form-group-error" v-if="r$.lastName.$error">{{r$.$errors.lastName[0]}}</small>
      </div>
    </div>
  </div>
         
  <div class="row g-2">
    <div class="col-sm-6">
      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" id="password" v-model="r$.$value.password" :class="{'invalid': r$.password.$error}" />
        <small class="form-group-error" v-if="r$.password.$error">{{r$.$errors.password[0]}}</small>
      </div>
    </div>
    <div class="col-sm-6">
      <div class="form-group">
        <label for="passwordConfirm">Confirm Password</label>
        <input type="password" id="passwordConfirm" v-model="r$.$value.passwordConfirm" :class="{'invalid': r$.passwordConfirm.$error}" />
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