<script setup>

import {statusList} from "../helpers/configs.js";
const currentStatus =  defineModel("currentStatus");
</script>

<template>
<!--  {{ currentStatus }}-->
  <select class="status-select" v-model="currentStatus">
    <option v-for="(text,value) in statusList" :value="value" :selected="currentStatus === value">{{ text }}</option>
  </select>
</template>

<style scoped>

</style>