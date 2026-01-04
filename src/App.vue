<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-black font-sans text-gray-900 dark:text-gray-100">
    <NavBar />

    <main>
      <RouterView />
    </main>

    <Footer />
  </div>
</template>
