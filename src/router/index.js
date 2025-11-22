import { createRouter, createWebHistory } from "vue-router";
import Add from "../components/students/Add.vue";
import Edit from "../components/students/edit.vue";
import List from "../components/students/list.vue";
import View from "../components/students/view.vue";
import NotFoundPage from "../View/NotFoundPage.vue";

const routes = [
  { path: "/", component: List, name: "StudentList" },
  { path: "/add", component: Add, name: "AddStudent" },
  { path: "/edit/:id", component: Edit, name: "EditStudent" },
  { path: "/view/:id", component: View, name: "ViewStudent" },
  { path: "/:pathMatch(.*)*", component: NotFoundPage, name: "NotFound" },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;