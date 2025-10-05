<template>
  <div class="container mx-auto p-4">
    <h2 class="text-xl font-bold mb-4">Daftar Produk</h2>
    
    <input 
      v-model="searchQuery" 
      type="text" 
      placeholder="Cari produk..." 
      class="w-full px-4 py-2 border border-gray-300 rounded mb-4"
    />
    
    <button @click="exportToCSV" class="mb-4 px-4 py-2 bg-green-500 text-white rounded">
      Export CSV
    </button>
    
    <table class="min-w-full bg-white border">
      <thead>
        <tr class="border-b">
          <th class="py-2 px-4 border-r">Nomor</th>
          <th class="py-2 px-4 border-r">Nama Produk</th>
          <th class="py-2 px-4 border-r">SKU</th>
          <th class="py-2 px-4 border-r">Quantity</th>
          <th class="py-2 px-4 border-r">Location</th>
          <th class="py-2 px-4 border-r">Status</th>
          <th class="py-2 px-4">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(product, index) in filteredProducts" :key="product.id" class="border-b">
          <td class="py-2 px-4 border-r text-center">{{ index + 1 }}</td>
          <td class="py-2 px-4 border-r text-center">{{ product.name }}</td>
          <td class="py-2 px-4 border-r text-center">{{ product.sku }}</td>
          <td class="py-2 px-4 border-r text-center">{{ product.quantity }}</td>
          <td class="py-2 px-4 border-r text-center">{{ product.location }}</td>
          <td class="py-2 px-4 border-r text-center">{{ product.status }}</td>
          <td class="py-2 px-4 text-center">
            <span @click="editProduct(product.id)" class="text-blue-500 cursor-pointer mr-4">Edit</span>
            <span @click="deleteProduct(product.id)" class="text-red-500 cursor-pointer">Hapus</span>
          </td>
        </tr>
      </tbody>
    </table>
    
    <router-link to="/add-product" class="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded">
      Tambah Produk
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getProductsResource, deleteProductData } from '@/services/product.service';

const products = ref([]);
const searchQuery = ref('');
const router = useRouter();

onMounted(() => {
  fetchProducts();
});

const fetchProducts = async () => {
  const { data, error } = await getProductsResource();
  if (error) {
    console.error('Error fetching products:', error);
  } else {
    products.value = data || [];
  }
};

const filteredProducts = computed(() => {
  return products.value.filter(product => 
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const editProduct = (productId) => {
  router.push(`/edit-product/${productId}`);
};

const deleteProduct = async (productId) => {
  const confirmation = confirm("Apakah Anda yakin ingin menghapus produk ini?");
  if (!confirmation) return;

  const accessToken = ""; 

  const { data, error } = await deleteProductData(accessToken, productId);
  if (error) {
    console.error('Error deleting product:', error);
    alert("Gagal menghapus produk.");
  } else {
    alert("Produk berhasil dihapus.");
    products.value = products.value.filter((product) => product.id !== productId);
  }
};

const exportToCSV = () => {
  const csvContent = [
    ["Nomor", "Nama Produk", "SKU", "Quantity", "Location", "Status"],
    ...products.value.map((product, index) => [
      index + 1, product.name, product.sku, product.quantity, product.location, product.status
    ])
  ].map(e => e.join(",")).join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'daftar_produk.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
</script>
