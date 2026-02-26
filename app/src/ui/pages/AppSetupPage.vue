<script setup>
//-----------------------------------------------------------------------
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToasts } from '@vue-library/dialogs/useToasts.js'
import { ROUTES } from 'src/code/enums.js';
//-----------------------------------------------------------------------
import api from 'src/code/app/serverApis.js'
//-----------------------------------------------------------------------
import AppSetup from '/src/ui/_setup/AppSetup.vue';
//-----------------------------------------------------------------------
const router = useRouter();
const toasts = useToasts();
//-----------------------------------------------------------------------
const showSetup = ref(false);
const showWarning = ref(false);
const showFatalError = ref(false);
//-----------------------------------------------------------------------
async function formSubmit(evt) {
  let res = await api.utils.dbSetup(evt);
  if(res.success) {
    toasts.success(res.message);
    router.push({ name: ROUTES.AUTH });
  } else {
    toasts.error(res.message);
  }
}
//-----------------------------------------------------------------------
async function dbExists() {  
  let res = await api.utils.dbConnect();
  console.log(res);
  if(res.success) {
    showWarning.value = true;
    setTimeout(() => {
      router.push({ name: ROUTES.AUTH });
    }, 2000);
  } else if(res.data.code===100) {
    showWarning.value = true;
    showSetup.value = true;
  } else {
    showFatalError.value = true;
  }
}
//-----------------------------------------------------------------------
onMounted(async () => {
  dbExists();
});
//-----------------------------------------------------------------------
</script>
<template>
<div class="d-flex flex-column justify-content-center align-items-center pt-5">

  <AppSetup @submit="formSubmit" v-if="showSetup"></AppSetup>

  <div class="alert alert-warning" style="width: 450px" v-if="showWarning">
    <h1 class="h4">Database Setup Flow</h1>
    <p>
      The Setup Flow routine is for dev only. DO NOT use this flow in a PRODUCTION environment.
    </p>
    <p>
      This is for rapid Vue app and mySql database setup.
    </p>
  </div>

  <div class="alert alert-info" style="width: 450px" v-if="showSetup">
    <h1 class="h4">Setup Flow</h1>
    <p>          
      Once the database is set up, be sure to change <strong>/.env.*</strong> files:
    </p>
    <p>
      In <strong>api/.env.*</strong>, change the DB_DATABASE key to the "Database Name" you assigned.
    </p>
    <p>
      In <strong>app/.env.*</strong>, change the VITE_SETUP key to 'false'.
    </p>
  </div>

  <div class="alert alert-error" style="width: 450px" v-if="showFatalError">

    <h2 class="h4">Database Connection Error</h2>
    <p>
      The system has detected an error in the database connection or configuration. Please check
      the mySql configuration and database connections in the <strong>api/.env.*</strong> file.
    </p>
  </div>

</div>
</template>
