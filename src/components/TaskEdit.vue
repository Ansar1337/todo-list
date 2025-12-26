<script setup>

import router from "../router/router.js";
</script>

<template>
  <!--   ЭКРАН РЕДАКТИРОВАНИЯ/ДОБАВЛЕНИЯ ЗАДАЧ-->
  <div class="container-add">
    <div class="task-description">
      <input type="text" class="tasks" value="Task Name">
      <select class="status-select">
        <option value="in-progress">In Progress</option>
        <option value="finished">Finished</option>
      </select>
    </div>
    <div class="task-body">
      <textarea placeholder="Введите описание задачи"></textarea>
    </div>
    <div class="controls-add">
      <button class="btn">OK</button>
      <button class="btn" @click="router.replace('/')">CANCEL</button>
    </div>
  </div>
</template>

<style scoped>
/*Экран редактирования/добавления*/
.container-add {
  display: flex;
  flex-direction: column;
}

.task-description {
  display: flex;
  gap: 15px;
}

.task-body {
  display: flex;
  margin-top: 15px;
}

.task-body textarea {
  width: 100%;
  height: 100px;
}

.controls-add {
  display: flex;
  gap: 100px;
  margin-top: 15px;
}
</style>