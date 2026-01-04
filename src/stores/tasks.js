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

            //update(id, name, pri...))
            function updateTask(id, name, priority, description) {

            }

            //remove
            function removeTask(id) {
                const taskId = tasks.value.findIndex(item => item.id === id);
                tasks.value.splice(taskId, 1);
                knownIds.splice(taskId, 1);
                console.log(tasks.value);
                console.log(knownIds);
            }

            return {tasks, addTask, removeTask}
        }
    );