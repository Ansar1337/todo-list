import {defineStore} from "pinia";
import {ref} from "vue";
import {Task} from "../helpers/classes/Task.js";

export const useTasksStore =
    defineStore("tasks", () => {
            const tasks = ref([]);

            //add
            function addTask(taskName, status, priority, description) {
                const task = new Task(taskName, status, priority, description);
                this.tasks.push(task);
                console.log(tasks);
            }

            //update(id, name, pri...))
            //remove
            return {tasks,addTask}
        }
    );