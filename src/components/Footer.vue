<script setup lang="ts">
  import { Mail, Linkedin, Github } from 'lucide-vue-next'
  const currentYear: number = new Date().getFullYear()
</script>

<template>
  <footer class="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
    <div class="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
      <div class="flex justify-center space-x-6 md:order-2">
        <a
          href="mailto:abenacicamireku@gmail.com"
          target="_blank"
          class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
        >
          <span class="sr-only">Email</span>
          <Mail class="h-6 w-6" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
        >
          <span class="sr-only">LinkedIn</span>
          <Linkedin class="h-6 w-6" />
        </a>
        <a
          href="https://github.com/abena-cica"
          target="_blank"
          class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
        >
          <span class="sr-only">GitHub</span>
          <Github class="h-6 w-6" />
        </a>
      </div>
      <div class="mt-8 md:order-1 md:mt-0">
        <p class="text-center text-xs leading-5 text-gray-500">
          &copy; {{ currentYear }} Cica Abena Mireku • Data Analyst • Crafted with Precision
        </p>
      </div>
    </div>
  </footer>
</template>

