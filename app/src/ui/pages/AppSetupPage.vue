<script setup>
//-----------------------------------------------------------------------
import AppSetup from '/src/ui/_setup/AppSetup.vue';

const API_ROOT = import.meta.env.VITE_API_URL
//-----------------------------------------------------------------------
async function formSubmit(evt) {
  console.log(evt)
  

  let data = JSON.stringify(evt);

  let res = await fetch(`${API_ROOT}/database/setup`,  { method: 'POST', body: data, headers: {'Content-Type': 'application/json'} }).then(r => r.json());

  
  console.log(res)

}
//-----------------------------------------------------------------------
</script>
<template>
<div class="d-flex justify-content-center pt-5">
  <AppSetup @submit="formSubmit"></AppSetup>
</div>
</template>
