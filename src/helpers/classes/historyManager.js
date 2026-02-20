/*
historyManager класс отвечающий за очередб событий. Содержит в себе методы addUndo, addRedo
* */
class HistoryManager {
    #undoQueue = [];
    #redoQueue = [];
    #undoCallback = [];
    #redoCallback = [];

    addUndo(changes) {
        this.#undoQueue.push(changes);
        // Можем очистить redo стэк
        //this.#redoQueue = [];
    }

    addRedo(changes) {
        this.#redoQueue.push(changes);
    }

    undo() {
        const action = this.#undoQueue.pop();
        this.#undoCallback.forEach(callback => callback(action));
        this.addRedo(action);
    }

    redo() {
        const action = this.#redoQueue.pop();
        this.#redoCallback.forEach(callback => callback(action));
        this.addUndo(action);
    }

    get undoQueue() {
        return this.#undoQueue;
    }

    registerUndoCallback(cb) {
        this.#undoCallback.push(cb);
    }

    registerRedoCallback(cb) {
        this.#redoCallback.push(cb);
    }
}

const exported = new HistoryManager();
export default exported;