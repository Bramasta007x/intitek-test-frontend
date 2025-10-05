// import { authGuard } from "@auth0/auth0-vue";
import { createRouter, createWebHistory } from "vue-router";

const DaftarProduk = () => import("@/components/pages/daftar-produk-page.vue");
const TambahProduk = () => import("@/components/pages/tambah-produk-page.vue");
const EditProduk = () => import("@/components/pages/edit-produk-page.vue");


const routes = [
  {
    path: "/",
    component: DaftarProduk,
    // beforeEnter: authGuard,
  },
  {
    path: "/products",
    component: DaftarProduk,
    // beforeEnter: authGuard,
  },
  {
    path: "/add-product",
    component: TambahProduk,
    // beforeEnter: authGuard,
  },
  {
    path: "/edit-product/:id",
    component: EditProduk,
    // beforeEnter: authGuard,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;