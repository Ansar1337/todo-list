import {defineStore} from "pinia";
import {ref} from "vue";
import {Task} from "../helpers/classes/Task.js";
import {maxPriority, statusList} from "../helpers/configs.js";
import {getTasksData} from "../helpers/dataProvider.js";

export const useTasksStore =
    defineStore("tasks", () => {
            const tasks = ref(getTasksData());
            const knownIds = [];


            //add
            function addTask({id, taskName, status, priority, description}) {
                if (
                    (!knownIds.includes(id)) &&
                    (Object.keys(statusList).includes(status)) &&
                    (typeof priority === "number" && priority >= 0 && priority <= maxPriority)
                ) {
                    const task = new Task(
                        id,
                        taskName,
                        status,
                        priority,
                        description
                    );
                    tasks.value.push(task);
                    knownIds.push(id);
                    console.log(tasks.value);
                }
            }

            //update(id, name, pri...))
            function updateTask(updatedTask) {
                const taskId = tasks.value.findIndex(item => item.id === updatedTask.id);

                tasks.value[taskId] = updatedTask;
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

            return {tasks, updateTask, removeTask, addTask}
        }
    );