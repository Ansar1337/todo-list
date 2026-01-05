<script setup>

import router from "../router/router.js";
import Task from "./Task.vue";
import {useTasksStore} from "../stores/tasks.js";

const taskStore = useTasksStore();
</script>

<template>
  <!--  ГЛАВНЫЙ ЭКРАН-->
  <div class="container">
    <div class="tasks-list">
      <Task v-for="(item) in taskStore.tasks.sort((a, b) => b.priority - a.priority)" :key="item.id"
            :task-id="item.id"
            @click="router.push({name: 'Task Edit', params: {id: item.id}})"
      />
    </div>

    <div class="controls">
      <div class="btn-group">
        <button class="btn">UN</button>
        <button class="btn">RE</button>
      </div>
      <button class="btn btn-add" @click="router.push({name:'Task Edit', params:{id: 'new'}})">ADD TASK</button>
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