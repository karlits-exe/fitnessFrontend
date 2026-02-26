import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.min.js";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "notyf/notyf.min.css";
import "./assets/main.css";
import { createApp } from 'vue'
import { createPinia } from "pinia";
import App from './App.vue'
import { createRouter, createWebHistory } from "vue-router";
import router from './router'
const app = createApp(App);

app.use(createPinia());
app.use(router)
app.mount("#app");

