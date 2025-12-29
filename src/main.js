import {createApp} from 'vue'
import './style.css'
import App from './App.vue'
import router from "./router/router.js";
import {createPinia} from "pinia";

const piniaPlugin = createPinia();

createApp(App).use(piniaPlugin).use(router).mount('#app');