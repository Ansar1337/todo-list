<script setup>

import router from "../router/router.js";
import {statusList, maxPriority} from "../helpers/configs.js";
import {useTasksStore} from "../stores/tasks.js";
import {useRoute} from "vue-router";
import TaskStatusSelect from "./TaskStatusSelect.vue";
import {ref} from "vue";


const route = useRoute();
const routeId = route.params.id;
const taskStore = useTasksStore();

const isNew = routeId === 'new';
const task = (isNew ? {
          id: Date.now(),
          taskName: '',
          status: 'in-progress',
          priority: 1,
          description: ''
        }
        : JSON.parse(JSON.stringify(taskStore.tasks.find(item => item.id.toString() === routeId)))
);

function saveTask() {
  if (isNew) {
    console.log('Adding task:', task)
    taskStore.addTask(task);
  } else {
    console.log('Updating task:', task)
    taskStore.updateTask(task);
  }
  router.push({name: 'Task View'});
}
</script>

<template>
  <!--   ЭКРАН РЕДАКТИРОВАНИЯ/ДОБАВЛЕНИЯ ЗАДАЧ-->
  <div class="container-add">
    <div class="task-description">
      <!--      {{ task }}-->
      <input name="task-name" type="text" class="task-name" v-model="task.taskName">

      <label class="label">Status:
        <TaskStatusSelect v-model:currentStatus="task.status"/>
      </label>

      <label class="label">Priority:
        {{ task.priority }}
        <select v-model="task.priority" name="priority" class="priority-select">
          <option v-for="i in maxPriority" :key="i" :value="i">
            {{ i }}
          </option>
        </select>
      </label>

    </div>

    <div class="task-body">
      <textarea v-model="task.description" placeholder="Введите описание задачи"></textarea>
    </div>
    <div class="controls-add">
      <button class="btn" @click="saveTask">OK</button>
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