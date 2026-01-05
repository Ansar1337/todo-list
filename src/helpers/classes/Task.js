export class Task {
    id;
    taskName;
    status;
    priority;
    description;


    constructor(id, taskName, status, priority, description) {
        this.id = id;
        this.taskName = taskName;
        this.status = status;
        this.priority = priority;
        this.description = description;
    }
}