<script setup>

import router from "../router/router.js";
import {statusList,maxPriority} from "../helpers/configs.js";
</script>

<template>
  <!--   ЭКРАН РЕДАКТИРОВАНИЯ/ДОБАВЛЕНИЯ ЗАДАЧ-->
  <div class="container-add">
    <div class="task-description">
      <input name="task-name" type="text" class="task-name" value="Task Name">

      <label class="label">Status:
        <select name="status" class="status-select">
          <option v-for="(text, value) in statusList" :value="value">{{ text }}</option>
        </select>
      </label>

      <label class="label">Priority:
        <select name="priority" class="priority-select">
          <option v-for="i in maxPriority" :key="i" :value="i">
            {{i}}
          </option>
        </select>
      </label>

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
  flex-direction: column;
  gap: 15px;
}

.task-name {
  text-align: center;
}

.status-select {
  text-align: center;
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