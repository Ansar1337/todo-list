import TaskView from "../components/TaskView.vue";
import TaskEdit from "../components/TaskEdit.vue";

const routes = [
    {
        path: '/',
        name: 'Task View',
        component: TaskView
    },
    {
        path: '/edit/:id',
        name: 'Task Edit',
        component: TaskEdit
    },
];

export default routes;