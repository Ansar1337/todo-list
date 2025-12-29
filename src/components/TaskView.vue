<script setup>

import router from "../router/router.js";
import Task from "./Task.vue";

const tasks = [
  {
    id: 0,
    taskName: "Cook dinner",
    status: "in progress",
    priority: 5,
    taskDesc: "..."
  },
  {
    id: 1,
    taskName: "Clean room",
    status: "finished",
    priority: 0,
    taskDesc: "..."
  },
  {
    id: 2,
    taskName: "Do homework",
    status: "in progress",
    priority: 7,
    taskDesc: "..."
  },
]
</script>

<template>
  <!--  ГЛАВНЫЙ ЭКРАН-->
  <div class="container">
    <div class="tasks-list">
      <Task v-for="(item) in tasks.sort((a, b) => b.priority - a.priority)" :key="item.id"
            :task="item"
      />
    </div>

    <div class="controls">
      <div class="btn-group">
        <button class="btn">UN</button>
        <button class="btn">RE</button>
      </div>
      <button class="btn btn-add" @click="router.replace('/edit')">ADD TASK</button>
    </div>
  </div>
</template>

<style scoped>
/*Главный Экран*/
.container {
  margin-bottom: 150px;
}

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