<template>
  <div class="container mx-auto p-4">
    <h2 class="text-xl font-bold mb-4">Edit Produk</h2>
    <form @submit.prevent="updateProduct">
      <div class="mb-4">
        <label class="block font-medium">Nama Produk</label>
        <input v-model="product.name" type="text" class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>
      <div class="mb-4">
        <label class="block font-medium">SKU</label>
        <input v-model="product.sku" type="text" class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>
      <div class="mb-4">
        <label class="block font-medium">Quantity</label>
        <input v-model="product.quantity" type="number" class="w-full px-4 py-2 border border-gray-300 rounded"
          required />
      </div>
      <div class="mb-4">
        <label class="block font-medium">Location</label>
        <input v-model="product.location" type="text" class="w-full px-4 py-2 border border-gray-300 rounded"
          required />
      </div>
      <div class="mb-4">
        <label class="block font-medium">Status</label>
        <select v-model="product.status" class="w-full px-4 py-2 border border-gray-300 rounded" required>
          <option value="available">Available</option>
          <option value="out_of_stock">Out of Stock</option>
          <option value="low_stock">Low Stock</option>
        </select>
      </div>
      <div class="flex gap-4">
        <button type="submit" class="px-4 py-2 bg-green-500 text-white rounded">Simpan Perubahan</button>
        <router-link to="/" class="px-4 py-2 bg-gray-500 text-white rounded">Batal</router-link>
      </div>
    </form>
    <div v-if="error" class="mt-4 text-red-500">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getProductById, putProductResource } from '@/services/product.service';

const route = useRoute();
const router = useRouter();
const product = ref({
  name: '',
  sku: '',
  quantity: '',
  location: '',
  status: '',
});
const error = ref('');
const accessToken = 'your_access_token_here'; // Ganti dengan cara ambil token yang benar

onMounted(async () => {
  const { data, error: fetchError } = await getProductById(route.params.id);
  if (fetchError) {
    error.value = 'Gagal mengambil data produk.';
    console.error('Error fetching product:', fetchError);
  } else if (data) {
    product.value = { ...data };
  } else {
    error.value = 'Produk tidak ditemukan.';
  }
});

const updateProduct = async () => {
  error.value = '';
  try {
    const { error: updateError } = await putProductResource(accessToken, route.params.id, product.value);
    if (updateError) {
      error.value = 'Gagal memperbarui produk.';
    } else {
      alert('Produk berhasil diperbarui.');
      router.push('/products');
    }
  } catch (err) {
    error.value = 'Terjadi kesalahan saat memperbarui produk.';
    console.error(err);
  }
};
</script>