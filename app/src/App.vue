<script setup>
import AppSetup from './ui/_setup/AppSetup.vue';

function formSubmit(evt) {
  console.log(evt)
}

</script>

<template>
<div class="d-flex justify-content-center pt-5">
  <AppSetup @submit="formSubmit"></AppSetup>
</div>
</template>
