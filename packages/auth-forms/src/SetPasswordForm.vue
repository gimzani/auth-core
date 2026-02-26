<script setup>
//----------------------------------------------------------
import { ref } from 'vue'
import { useRegle } from '@regle/core';
import { required, sameAs, withMessage } from '@regle/rules';
//----------------------------------------------------------
const props = defineProps({ loginLabel: { type: String } });
const emit = defineEmits(['submit', 'form-error', 'login-request']);
//----------------------------------------------------------
const form = ref({ password: '', passwordConfirm:'' });
const { r$ } = useRegle(form, {
  password: { 
    required: withMessage(required, 'Please enter your password.'), 
  },
  passwordConfirm: { 
    required: withMessage(required, 'Please confirm your password.'), 
    sameAs: withMessage(sameAs(() => form.value.password), 'Passwords must match.')
  }
})
//----------------------------------------------------------
async function setPassword() {
  const { valid, data } = await r$.$validate();
  if(valid) {
    emit('submit', {
      password: data.password
    });
    emit('form-error', null);
  } else {
    emit('form-error', 'Please check the form for errors.');
  }  
}
//----------------------------------------------------------
</script>
<template>
<div class="auth-form">

  <div class="panel">

    <div class="h3 mb-2">Set Password</div>
    
    <div class="form-group">
      <label for="Password">Password</label>
      <input type="password" name="Password" v-model="r$.$value.password" :is-valid="!r$.password.$error" />
      <small class="form-group-error" :class="{'active': r$.$errors.password[0]}">{{ r$.$errors.password[0] }}</small>
    </div>

    <div class="form-group">
      <label for="ConfirmPassword">Confirm Password</label>
      <input type="password" name="ConfirmPassword" v-model="r$.$value.passwordConfirm" :is-valid="!r$.passwordConfirm.$error" />
      <small class="form-group-error" :class="{'active': r$.$errors.passwordConfirm[0]}">{{ r$.$errors.passwordConfirm[0] }}</small>
    </div>

    <div class="d-flex justify-content-between mt-3">
      <div class="ps-2">
        <a href="#" @click.prevent="$emit('login-request')">{{ loginLabel }}</a>
      </div>
      <div>
        <button class="btn btn-primary" @click="setPassword">Set Password</button>
      </div>
    </div>
  </div>

</div>
</template>