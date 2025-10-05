<template>
  <div class="flex flex-col min-h-screen">
    <!-- Page Content -->
    <div class="flex-grow w-full bg-gray-100 p-4">
      <router-view></router-view>
    </div>

    <!-- Footer -->
    <footer class="bg-white shadow py-0.5 text-center text-gray-600 text-sm">
      &copy; 2024 Sales Transaction Made by Bramasta Albatio - All Rights Reserved
    </footer>
  </div>
</template>

<style scoped>
/* Padding vertikal super kecil */
footer {
  padding: 0.125rem 1rem; /* Sangat kecil, hampir rata */
}
</style>
