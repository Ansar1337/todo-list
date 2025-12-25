<script setup>

</script>

<template>
  <!--  ГЛАВНЫЙ ЭКРАН-->
  <div class="container">
    <div class="tasks-list">
      <!--        TASK 1-->
      <div class="task-item">
        <input type="text" class="tasks" value="task1">
        <select class="status-select">
          <option value="in-progress">In Progress</option>
          <option value="finished">Finished</option>
        </select>
      </div>
      <!--        TASK 2-->
      <div class="task-item">
        <input type="text" class="tasks" value="task2">
        <select class="status-select">
          <option value="in-progress">In Progress</option>
          <option value="finished">Finished</option>
        </select>
      </div>
      <!--        TASK 3-->
      <div class="task-item">
        <input type="text" class="tasks" value="task3">
        <select class="status-select">
          <option value="in-progress">In Progress</option>
          <option value="finished">Finished</option>
        </select>
      </div>
    </div>

    <div class="controls">
      <div class="btn-group">
        <button class="btn">UN</button>
        <button class="btn">RE</button>
      </div>
      <button class="btn btn-add">ADD TASK</button>
    </div>
  </div>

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
      <button class="btn">CANCEL</button>
    </div>
  </div>
</template>

<style scoped>
/*Главный Экран*/
.container {
  margin-bottom: 150px;
}

.task-item {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.tasks {
  width: 150px;
  text-align: center;
}

.status-select {
  cursor: pointer;
}

.controls {
  display: flex;
  gap: 20px;
}

.btn {
  border: 2px solid #fff;
}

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
