<script setup>

import router from "../router/router.js";
import Task from "./Task.vue";
import {useTasksStore} from "../stores/tasks.js";

const taskStore = useTasksStore();
defineProps(["caption","statusWhiteList"]);

/*
1. Передавать список разрешенных статусов тасков
2. Проверять если конктретный task.status в этом списке для его отображения
* */
</script>

<template>
  <fieldset>
    <legend>{{caption}}</legend>
    <div class="tasks-list">
      <div v-for="(item) in taskStore.tasks.sort((a, b) => b.priority - a.priority)" :key="item.id">
        <Task
            v-if="statusWhiteList.includes(item.status)"
            :task-id="item.id"
            :data-attr="JSON.stringify(item)"
            @click="router.push({name: 'Task Edit', params: {id: item.id}})"
        />
      </div>
    </div>
  </fieldset>
</template>

<style scoped>

</style>