<template>
  <div class="container mx-auto p-4">
    <h2 class="text-xl font-bold mb-4">Tambah Produk</h2>

    <!-- Form Produk -->
    <form @submit.prevent="submitForm" class="bg-white p-6 rounded shadow">
      <div class="mb-4">
        <label for="productName" class="block text-gray-700">Nama Produk</label>
        <input v-model="productName" type="text" id="productName"
          class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>

      <div class="mb-4">
        <label for="productSku" class="block text-gray-700">SKU</label>
        <input v-model="productSku" type="text" id="productSku"
          class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>

      <div class="mb-4">
        <label for="productQuantity" class="block text-gray-700">Quantity</label>
        <input v-model="productQuantity" type="number" id="productQuantity"
          class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>

      <div class="mb-4">
        <label for="productLocation" class="block text-gray-700">Location</label>
        <input v-model="productLocation" type="text" id="productLocation"
          class="w-full px-4 py-2 border border-gray-300 rounded" required />
      </div>

      <div class="mb-4">
        <label for="productStatus" class="block text-gray-700">Status</label>
        <select v-model="productStatus" id="productStatus" class="w-full px-4 py-2 border border-gray-300 rounded" required>
          <option value="available">Available</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
      </div>

      <div class="flex justify-end">
        <button type="submit" class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Tambah Produk
        </button>
      </div>
    </form>

    <!-- Tampilkan pesan sukses atau error -->
    <div v-if="error" class="mt-4 text-red-500">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { postProductResource } from '@/services/product.service';

const router = useRouter();
const productName = ref('');
const productSku = ref('');
const productQuantity = ref('');
const productLocation = ref('');
const productStatus = ref('available');
const error = ref('');

const accessToken = 'your_access_token_here';

const submitForm = async () => {
  error.value = '';

  const productData = {
    name: productName.value,
    sku: productSku.value,
    quantity: productQuantity.value,
    location: productLocation.value,
    status: productStatus.value,
  };

  try {
    const { data, error: responseError } = await postProductResource(accessToken, productData);

    if (responseError) {
      error.value = 'Gagal menambahkan produk. Silakan coba lagi.';
    } else {
      router.push('/products');
    }
  } catch (err) {
    error.value = 'Terjadi kesalahan saat mengirim data.';
    console.error(err);
  }
};
</script>
