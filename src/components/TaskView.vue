<script setup>

import {useTasksStore} from "../stores/tasks.js";
import TaskButtons from "./TaskButtons.vue";
import TaskList from "./TaskList.vue";

const taskStore = useTasksStore();
</script>

<template>
  <!--  ГЛАВНЫЙ ЭКРАН-->
  <div class="container">
<!--    // 1-->

   <TaskList caption="Unfinished" :status-white-list="['in-progress','waiting']"/>

<!--    // 2-->
   <TaskList caption="Finished" :status-white-list="['finished']"/>

    <TaskButtons/>
  </div>
</template>

<style scoped>
/*Главный Экран*/
.container {
  margin-bottom: 150px;
}
</style>