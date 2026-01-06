<script setup>

import {statusList} from "../helpers/configs.js";

defineProps(["currentStatus"]);
</script>

<template>
  <select class="status-select">
    <option v-for="(text,value) in statusList" :value="value" :selected="currentStatus === value">{{ text }}</option>
  </select>
</template>

<style scoped>

</style>