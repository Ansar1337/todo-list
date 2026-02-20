<script setup>
import {statusList} from "../helpers/configs.js";
import {useTasksStore} from "../stores/tasks.js";
import TaskStatusSelect from "./TaskStatusSelect.vue";
import {computed} from "vue";

const props = defineProps(["taskId"]);
const taskStore = useTasksStore();

const task = taskStore.tasks.find(item => item.id === props.taskId);

function remove(e) {
  e.stopPropagation();
  taskStore.removeTask(task);
}
</script>

<template>
  <div :class="`task-item ${task.status}`">
    <!--    {{ taskId }}
        {{ task }}-->
    {{ task.status }}
    <div class="task-priority">{{ task.priority }}</div>
    <div class="tasks">{{ task.taskName }}</div>
    <TaskStatusSelect v-model:currentStatus="task.status" @click="e => e.stopPropagation()"/>
    <button class="btn-bin" @click="remove">
      <img alt="bin icon" src="/images/iconmonstr-trash-can-lined.svg">
    </button>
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

.btn-bin img {
  width: 20px;
}
</style>