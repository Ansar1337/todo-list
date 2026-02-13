### Алгоритм

0. Нужно хранить всё чтобы ОТКАТИТЬ действие. Для этого подойдет обьект, будем описывать каждое действие как обьект
   0.1 В идеале контент обьекта будем таким:
   {
   task
   beforeState //
   afterState
   do()
   undo()
   }

action {
task
afterState {????}// изменненое состояние
}

afterState {
// case1: Если что-то изменилось в таске
name: null
priority: null
status: null
description: ""
deleted: false
// может поменятся что-то одно

// case2: Если таску удалили
name: 
priority: 
status:
description:
deleted: true
}

1. Нужно два стака (undo, redo). Стек = структура LIFO (последний вошёл, первый вышел).
   1.1 undoStack — история действий
   1.2 redoStack — отменённые действия, которые можно вернуть

2. Что считается "действием"?
   2.1 удаление таска
   2.1 изменение status
   2.1 редактирование таска

3. Что будем делать?
   3.1 Создадим два пустых стака. undoStack, redoStack
   3.2 Создадим обьект "action" который будет хранить контекст операзий undo, redo
   {
   do:   function,
   undo: function
   }

4. Use case (пользователь удаляет таск)
   4.1 Выполнить action.do()
   4.2 Положить action в undoStack
   4.3 Очистить redoStack так как уже новая история

5. Undo
   5.1 Проверить что undoStack не пуст
   5.2 Достать последнее действие из undoStack
   5.3 Выполнить action.undo()
   5.4 Положить action в redoStack

6. Redo
   6.1 Проверить что redoStack не пуст
   6.2 Достать последнее действие из redoStack
   6.3 Выполнить action.do()
   6.4 Положить action в undoStack