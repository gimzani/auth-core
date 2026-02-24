<script setup>
//----------------------------------------------------------
import { ref, computed } from 'vue'
//----------------------------------------------------------
const emit = defineEmits(['submit']);
//----------------------------------------------------------
const code = ref(['','','','','','']);
//----------------------------------------
const d1 = ref(null);
const d2 = ref(null);
const d3 = ref(null);
const d4 = ref(null);
const d5 = ref(null);
const d6 = ref(null);
//----------------------------------------
const focusElements = [d1,d2,d3,d4,d5,d6];
const isValid = computed(() => code.value.join('').length===6 );
//----------------------------------------------------------
function setDigit(evt, ind) {
  //console.log(evt.key)
  if(/^\d$/.test(evt.key)) {      
    code.value[ind]=evt.key;
    if(ind<5) {        
      focusElements[ind+1].value.focus();
    } else {
      d6.value.blur()
    }
  } else if(evt.key==='Delete') {    
    code.value[ind]='';
  } else if(evt.key==='Backspace') {   
    code.value[ind]=''; 
    if(ind>0) {        
      focusElements[ind-1].value.focus();
    }
  }
}
//----------------------------------------------------------
function confirm() {
  emit('submit', code.value.join(''))
}
//----------------------------------------------------------
</script>
<template>
<div class="panel w-100">  
  <div class="h3 mb-3">Confrimation Code</div>
  <div class="confirmation-code">
    <input ref="d1" type="number" :value="code[0]" @keydown.prevent="setDigit($event, 0)" />
    <input ref="d2" type="number" :value="code[1]" @keydown.prevent="setDigit($event, 1)" />
    <input ref="d3" type="number" :value="code[2]" @keydown.prevent="setDigit($event, 2)" />
    <input ref="d4" type="number" :value="code[3]" @keydown.prevent="setDigit($event, 3)" />
    <input ref="d5" type="number" :value="code[4]" @keydown.prevent="setDigit($event, 4)" />
    <input ref="d6" type="number" :value="code[5]" @keydown.prevent="setDigit($event, 5)" />
  </div>
  <div class="d-flex justify-content-between mt-3">
    <div class="ps-2">
    </div>
    <div>
      <button class="btn btn-primary" @click="confirm" :disabled="!isValid">Confirm</button>
    </div>
  </div>
</div>
</template>

<style lang="scss" scoped>
.confirmation-code {
  display: flex;
  justify-content: center;

  input[type=number] {
    // display: flex;
    // justify-content: center;
    // align-items: center;
    caret-color: transparent;
    text-align: center;
    font-size: 3rem;
    margin: 0 3px;
    padding: 0;
    width: 50px;
  }
}
</style>