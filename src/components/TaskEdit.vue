<script setup>

import router from "../router/router.js";
import {statusList, maxPriority} from "../helpers/configs.js";
import {useTasksStore} from "../stores/tasks.js";
import {useRoute} from "vue-router";
import TaskStatusSelect from "./TaskStatusSelect.vue";


const route = useRoute();
const routeId = route.params.id;
const taskStore = useTasksStore();

const task = taskStore.tasks.find(item => item.id.toString() === routeId);
</script>

<template>
  <!--   ЭКРАН РЕДАКТИРОВАНИЯ/ДОБАВЛЕНИЯ ЗАДАЧ-->
  <div class="container-add">
    <div class="task-description">
      <!--      {{ task }}-->
      <input name="task-name" type="text" class="task-name" :value="task.taskName">

      <label class="label">Status:
        <TaskStatusSelect :current-status="task.status"/>
      </label>

      <label class="label">Priority:
        {{ task.priority }}
        <select name="priority" class="priority-select">
          <option v-for="i in maxPriority" :key="i" :value="i">
            {{ i }}
          </option>
        </select>
      </label>

    </div>

    <div class="task-body">
      <textarea placeholder="Введите описание задачи"></textarea>
    </div>
    <div class="controls-add">
      <button class="btn">OK</button>
      <button class="btn" @click="router.push({name:'Task View'})">CANCEL</button>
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