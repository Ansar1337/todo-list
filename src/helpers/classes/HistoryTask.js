import {Task} from "./Task.js";

export class HistoryTask {
    actionType;
    task;

    constructor(actionType, task) {
        this.task = task;
        this.actionType = actionType;
    }
}

