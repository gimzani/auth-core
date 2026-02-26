<script setup>
//----------------------------------------------------------
import { ref } from 'vue'
//----------------------------------------------------------
</script>
<template>
<div>
  <h1>        
    DASHBOARD
  </h1>
  <ul> 
    <li><RouterLink :to="{name: 'AdminPage'}">Admin</RouterLink></li>   
    <li><RouterLink :to="{name: 'UserAccountManagerPage'}">User Management</RouterLink></li> 
    
  </ul>
</div>
</template>