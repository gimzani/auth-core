<script setup>
//-----------------------------------------------------------------------
import AppSetup from '/src/ui/_setup/AppSetup.vue';
import { useToasts } from '@vue-library/dialogs/useToasts.js'
//-----------------------------------------------------------------------
const toasts = useToasts();

const API_ROOT = import.meta.env.VITE_API_URL
//-----------------------------------------------------------------------
async function formSubmit(evt) {
  let data = JSON.stringify(evt);
  let res = await fetch(`${API_ROOT}/database/setup`,  { method: 'POST', body: data, headers: {'Content-Type': 'application/json'} }).then(r => r.json());
  if(res.success) {
    toasts.success(res.message);
  } else {
    toasts.error(res.message);
  }
}
//-----------------------------------------------------------------------
</script>
<template>
<div class="d-flex flex-column justify-content-center align-items-center pt-5">
  <AppSetup @submit="formSubmit"></AppSetup>

  <div class="alert alert-info" style="width: 450px">
    <p>          
      Be sure to change <strong>api/.env.*</strong> and <strong>app/src/ui/router.js</strong> files.
    </p>
    <p>
      In <strong>api/.env.*</strong>, change the DB_DATABASE key to the "Database Name" you assign.
    </p>
    <p>
      In <strong>app/src/ui/router.js</strong>, change the default route to 'home' or 'auth'.
    </p>
  </div>
</div>
</template>
