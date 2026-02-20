import {Task} from "./Task.js";

export class HistoryTask {
    actionType;
    task;
    newValue;

    constructor(actionType, task, newValue = null) {
        this.task = task;
        this.actionType = actionType;
        this.newValue = newValue;
    }
}

