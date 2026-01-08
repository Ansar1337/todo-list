<script setup>
import {statusList} from "../helpers/configs.js";
import {useTasksStore} from "../stores/tasks.js";
import TaskStatusSelect from "./TaskStatusSelect.vue";

const props = defineProps(["taskId"]);
const taskStore = useTasksStore();

const task = taskStore.tasks.find(item => item.id === props.taskId);
</script>

<template>
  <div class="task-item">
    <!--    {{ taskId }}
        {{ task }}-->
    {{ task.status }}
    <div class="task-priority">{{ task.priority }}</div>
    <div class="tasks">{{ task.taskName }}</div>
    <TaskStatusSelect :current-status="task.status" @click="e => e.stopPropagation()"/>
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