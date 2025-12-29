export class Task {
    taskName;
    status;
    priority;
    description;


    constructor(taskName, status, priority, description) {
        this.taskName = taskName;
        this.status = status;
        this.priority = priority;
        this.description = description;
    }
}