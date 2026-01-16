const tasksData = JSON.parse(localStorage.getItem("tasksData")) ?? [
    {
        id: 1,
        taskName: "Клик для редактирования",
        status: "in-progress",
        priority: 10,
        description: "Описание вашей задачи"
    },
]


localStorage.setItem("tasksData", JSON.stringify(tasksData));

export function getTasksData() {
    return JSON.parse(localStorage.getItem("tasksData"));
}

export function saveTasksData(tasksArray) {
    localStorage.setItem("tasksData", JSON.stringify(tasksArray));
}