import {defineStore} from "pinia";
import {ref} from "vue";
import {Task} from "../helpers/classes/Task.js";
import {maxPriority, statusList} from "../helpers/configs.js";
import {getTasksData, saveTasksData} from "../helpers/dataProvider.js";
import historyManager from "../helpers/classes/historyManager.js";
import ActionTypes from "../helpers/classes/ActionTypes.js";
import {HistoryTask} from "../helpers/classes/HistoryTask.js";

export const useTasksStore =
    defineStore("tasks", () => {
            const tasks = ref([]);
            const knownIds = [];

            //load tasks
            function loadTask() {
                const taskData = getTasksData();

                for (let i = 0; i < taskData.length; i++) {
                    const obj = taskData[i];
                    tasks.value.push(new Task(obj.id, obj.taskName, obj.status, obj.priority, obj.description));
                    knownIds.push(obj.id);
                }
                /* console.log(taskData);
                 console.log(tasks.value);*/
            }

            //add
            function addTask({id, taskName, status, priority, description}, needUndo = true) {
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
                    // Update tasks[]
                    tasks.value.push(task);
                    knownIds.push(id);
                    // Update localStorage
                    saveTasksData(tasks.value);
                    console.log(tasks.value);

                    if (needUndo) {
                        historyManager.addUndo(new HistoryTask(ActionTypes.add, task));

                    }
                }
            }

            //update(id, name, pri...))
            function updateTask(updatedTask, needUndo = true) {
                const taskId = tasks.value.findIndex(item => item.id === updatedTask.id);
                // Нужно раскрыть рефку tasks[] и динамически поменять там значение по айди
                const oldTask = {...tasks.value[taskId]};

                tasks.value[taskId].taskName = updatedTask.taskName;
                tasks.value[taskId].status = updatedTask.status;
                tasks.value[taskId].priority = updatedTask.priority;
                tasks.value[taskId].description = updatedTask.description;

                updatedTask.taskName = oldTask.taskName;
                updatedTask.status = oldTask.status;
                updatedTask.priority = oldTask.priority;
                updatedTask.description = oldTask.description;

                // Update localStorage
                saveTasksData(tasks.value);
                console.log(tasks.value);

                if (needUndo) {
                    // Копия или ссылка?
                    historyManager.addUndo(new HistoryTask(ActionTypes.update, oldTask));
                }
            }

            //remove
            function removeTask(task, needUndo = true) {
                const tasksList = tasks.value;
                const taskId = tasksList.findIndex(item => item.id === task.id);

                const taskListId = tasksList[taskId];

                tasksList.splice(taskId, 1);
                knownIds.splice(taskId, 1);

                // Update localStorage
                saveTasksData(tasksList);

                console.log(tasksList);
                console.log(knownIds);

                if (needUndo) {
                    historyManager.addUndo(new HistoryTask(ActionTypes.remove, taskListId));
                }
            }


            // loading tasks
            loadTask();

            // Методы для взаимодействия с historyManager
            // Нужны данные для передачи в historyManage

            // Регистрация колбеков
            historyManager.registerUndoCallback((historyTask) => {
                switch (historyTask.actionType) {
                    case ActionTypes.add: {
                        removeTask(historyTask.task, false);
                        break;
                    }

                    case ActionTypes.update: {
                        updateTask(historyTask.task, false);
                        break;
                    }
                    case ActionTypes.remove: {
                        addTask(historyTask.task, false);
                        break;
                    }
                }
            });

            historyManager.registerRedoCallback((historyTask) => {
                switch (historyTask.actionType) {
                    case ActionTypes.add: {
                        addTask(historyTask.task, false);
                        break;
                    }

                    case ActionTypes.update: {
                        updateTask(historyTask.task, false);
                        break;
                    }
                    case ActionTypes.remove: {
                        removeTask(historyTask.task, false);
                        break;
                    }
                }
            });
            return {tasks, updateTask, removeTask, addTask, loadTask}
        }
    );