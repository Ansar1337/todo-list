<script setup>
import router from "../router/router.js";
import {statusList} from "../helpers/configs.js";

const props = defineProps(["task"]);
</script>

<template>
  <div class="task-item">
    <div class="task-priority">{{ task.priority }}</div>
    <div class="tasks" @click="router.replace('/edit')">{{ task.taskName }}</div>
    <select class="status-select">
      <option v-for="(text,value) in statusList" :value="value">{{ text }}</option>
    </select>
  </div>
</template>

<style scoped>
.task-item {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.tasks {
  width: 150px;
  border: 1px solid;
  border-radius: 5px;
  text-align: center;
  font-size: 15px;
  cursor: pointer;
}

.status-select {
  cursor: pointer;
}
</style>