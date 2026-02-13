<script setup>

import router from "../router/router.js";
import {useTasksStore} from "../stores/tasks.js";
import historyManager from "../helpers/classes/historyManager.js";

const taskStore = useTasksStore();
</script>

<template>
  <div class="controls">
    <div class="btn-group">
      <button class="btn" @click="historyManager.undo()">UN</button>
      <button class="btn" @click="historyManager.redo()">RE</button>
    </div>
    <button class="btn btn-add" @click="router.push({name:'Task Edit', params:{id: 'new'}})">ADD TASK</button>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  gap: 20px;
}

.btn {
  border: 2px solid #fff;
}

.btn-group {
  display: flex;
  gap: 10px;
}
</style>