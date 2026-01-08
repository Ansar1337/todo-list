import {defineStore} from "pinia";
import {ref} from "vue";
import {Task} from "../helpers/classes/Task.js";
import {maxPriority, statusList} from "../helpers/configs.js";

export const useTasksStore =
    defineStore("tasks", () => {
            const tasks = ref([]);
            const knownIds = [];

            //add
            function addTask(id, taskName, status, priority, description) {
                console.log(knownIds)
                // Проверка на айди
                if (
                    (!knownIds.includes(id)) &&
                    (Object.keys(statusList).includes(status)) &&
                    (typeof priority === "number" && priority >= 0 && priority <= maxPriority)
                ) {
                    const task = new Task(id, taskName, status, priority, description);
                    tasks.value.push(task);
                    knownIds.push(id);
                    console.log(tasks.value);
                }
            }

            function addTask_new(newTask) {
                if (
                    (!knownIds.includes(newTask.id)) &&
                    (Object.keys(statusList).includes(newTask.status)) &&
                    (typeof newTask.priority === "number" && newTask.priority >= 0 && newTask.priority <= maxPriority)
                ) {
                    const task = new Task(
                        newTask.id,
                        newTask.taskName,
                        newTask.status,
                        newTask.priority,
                        newTask.description
                    );
                    tasks.value.push(task);
                    knownIds.push(newTask.id);
                    console.log(tasks.value);
                }
            }

            //update(id, name, pri...))
            function updateTask(updatedTask) {
                const taskId = tasks.value.findIndex(item => item.id === updatedTask.id);

                tasks.value[taskId] = {
                    ...tasks.value[taskId],
                    ...updatedTask
                }
                console.log(tasks.value)
            }

            //remove
            function removeTask(id) {
                const taskId = tasks.value.findIndex(item => item.id === id);
                tasks.value.splice(taskId, 1);
                knownIds.splice(taskId, 1);
                console.log(tasks.value);
                console.log(knownIds);
            }

            return {tasks, addTask, updateTask, removeTask, addTask_new}
        }
    );