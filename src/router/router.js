import {createRouter, createWebHistory} from 'vue-router';
import routes from "./routes.js";

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from , next)=>{
    console.log(
        {
            from: from.fullPath,
            to: to.fullPath
        }
    );
    next();
});

export default router;