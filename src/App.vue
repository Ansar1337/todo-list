<script setup>

import {useTasksStore} from "./stores/tasks.js";
import {statusList} from "./helpers/configs.js";

const taskStore = useTasksStore();
taskStore.addTask(0, "Test", "in-progress", 10, "Long desc0");
taskStore.addTask(12, "Test1", "finished", 0, "Long desc1");
taskStore.addTask(23, "Test2", "in-progress", 9, "Long desc2");

// taskStore.removeTask(12);

</script>

<template>
  <router-view/>
</template>

<style scoped>

</style>
