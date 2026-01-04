<script setup lang="ts">
  import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section
    class="relative min-h-screen flex items-center justify-center pt-16 bg-white dark:bg-black overflow-hidden"
  >
    <!-- Data Grid Background -->
    <div
      class="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
      style="
        background-image: radial-gradient(#3b82f6 1px, transparent 1px);
        background-size: 40px 40px;
      "
    ></div>

    <!-- Background gradients -->
    <div
      class="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      aria-hidden="true"
    >
      <div
        class="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-pink-400 to-rose-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        style="
          clip-path: polygon(
            74.1% 44.1%,
            100% 61.6%,
            97.5% 26.9%,
            85.5% 0.1%,
            80.7% 2%,
            72.5% 32.5%,
            60.2% 62.4%,
            52.4% 68.1%,
            47.5% 58.3%,
            45.2% 34.5%,
            27.5% 76.7%,
            0.1% 64.9%,
            17.9% 100%,
            27.6% 76.8%,
            76.1% 97.7%,
            74.1% 44.1%
          );
        "
      ></div>
    </div>

    <div class="relative z-10 mx-auto max-w-4xl py-32 sm:py-48 lg:py-56 text-center px-4">
      <div
        class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 text-xs font-bold uppercase tracking-wider mb-8 ring-1 ring-inset ring-pink-700/10"
      >
        <span class="relative flex h-2 w-2">
          <span
            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"
          ></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
        </span>
        Available for new opportunities
      </div>
      <h1
        class="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-7xl mb-8"
      >
        Abena Cica Mireku
        <br />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500"
          >Data Analyst</span
        >
      </h1>
      <p class="mt-6 text-xl leading-8 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        I transform complex datasets into actionable business intelligence. Specializing in Python,
        SQL, and Power BI to build predictive models and automated analytics solutions.
      </p>
      <div class="mt-12 flex items-center justify-center gap-x-8">
        <a
          href="#projects"
          class="rounded-full bg-pink-600 px-8 py-4 text-base font-bold text-white shadow-xl hover:bg-pink-500 hover:scale-105 transform transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
          >Explore Projects</a
        >
        <a
          href="https://wa.me/233209892067"
          target="_blank"
          class="text-base font-bold leading-6 text-gray-900 dark:text-white hover:text-pink-600 dark:hover:text-pink-400 transition-colors flex items-center gap-2 group"
        >
          Get in touch
          <ArrowRight class="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>

    <div
      class="absolute inset-x-0 top-[calc(100%-20rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-40rem)]"
      aria-hidden="true"
    >
      <div
        class="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-rose-500 to-pink-400 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        style="
          clip-path: polygon(
            74.1% 44.1%,
            100% 61.6%,
            97.5% 26.9%,
            85.5% 0.1%,
            80.7% 2%,
            72.5% 32.5%,
            60.2% 62.4%,
            52.4% 68.1%,
            47.5% 58.3%,
            45.2% 34.5%,
            27.5% 76.7%,
            0.1% 64.9%,
            17.9% 100%,
            27.6% 76.8%,
            76.1% 97.7%,
            74.1% 44.1%
          );
        "
      ></div>
    </div>
  </section>
</template>
