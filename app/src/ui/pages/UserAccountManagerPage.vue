<script setup>
//-----------------------------------------------------------------------
import { ref, onMounted } from 'vue'
import { useToasts } from '@vue-library/dialogs/useToasts.js'
import DataGrid from '@vue-library/data-grid/DataGrid.vue'
//-----------------------------------------------------------------------
import api from 'src/code/app/serverApis.js'
//-----------------------------------------------------------------------
const toasts = useToasts();
//-----------------------------------------------------------------------
const headers = [
  { label: "Id", tag: "userAccountId" },
  { label: "First Name", tag: "firstName" },
  { label: "Last Name", tag: "lastName" },
  { label: "Email Address", tag: "emailAddress" }
]
//-----------------------------------------------------------------------
const userAccounts = ref([]);
//-----------------------------------------------------------------------
async function listUserAccounts() {
  const res = await api.userAccounts.list();
  if(res.success) {
    userAccounts.value = res.data;
  } else {
    toasts.error(res.message);
  }
}
//-----------------------------------------------------------------------
onMounted(() => {
  listUserAccounts();
});
//-----------------------------------------------------------------------
</script>
<template>
<div class="useraccount-manager-page">
  <h1>        
    USER ACCOUNTS
  </h1>

  <div>

    <DataGrid :headers="headers" :items="userAccounts"></DataGrid>


  </div>
</div>
</template>

<style scoped lang="scss">
.useraccount-manager-page {

}
</style>