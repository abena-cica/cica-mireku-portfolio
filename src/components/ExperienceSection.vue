<script setup lang="ts">
import { Briefcase, Calendar } from 'lucide-vue-next'
const jobs = [
  {
    title: 'Data Analyst (Remote)',
    company: 'Institute of Modern Technologies (IMT GHANA)',
    period: 'Sep 2023 - Dec 2025',
    description:
      'Cleaned, analyzed, and visualized complex datasets using industry-standard tools such as Excel, SQL, Python, and Power BI. Focused on improving accuracy and automating insight generation for research reports.',
  },
  {
    title: 'Data Analyst (Remote)',
    company: 'Pharmacy Network',
    period: 'Sep 2025 - Dec 2025',
    description:
      'Analyzed pharmacy sales and inventory datasets exceeding 100,000 records. Leveraged Python and SQL to uncover patterns that optimized stock management and significantly reduced medicine expiry rates by 15%.',
  },
]

const skills = [
  'Python (Pandas, NumPy)',
  'SQL (MySQL)',
  'Power BI',
  'Excel',
  'Data Cleaning & ETL',
  'Statistical Modeling',
  'Matplotlib & Seaborn',
]
</script>

<template>
  <section id="experience" class="py-24 bg-gray-50 dark:bg-zinc-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <!-- Professional Profile -->
        <div>
          <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6"
          >
            Professional Profile
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 mb-8">
            I am a motivated and detail‑oriented professional with a strong interest in technology
            and data‑driven problem solving. Experienced in supporting senior executives, managing
            confidential information, and ensuring smooth office operations. Having pursued a
            Master’s degree in Management and Administration, I have gained advanced skills in
            organizational strategy, leadership, and decision‑making. Actively developing practical
            expertise in data analysis using Excel, SQL, Power BI, Python and AI Tools, I help
            businesses and organizations understand and interpret actionable insights. I am
            recognized for adaptability, strong analytical thinking, and a commitment to continuous
            learning. I therefore bring a blend of administrative strength and technical capability
            to support organizational goals and businesses effectively.
          </p>

          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Technical Expertise
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in skills"
              :key="skill"
              class="inline-flex items-center rounded-md bg-pink-50 dark:bg-pink-900/30 px-3 py-1.5 text-sm font-medium text-pink-700 dark:text-pink-300 ring-1 ring-inset ring-pink-700/10"
              >{{ skill }}</span
            >
          </div>
        </div>

        <!-- Career Journey -->
        <div>
          <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6"
          >
            Career Journey
          </h2>
          <div class="space-y-8 border-l-2 border-gray-200 dark:border-gray-800 ml-3 pl-8 relative">
            <div v-for="(job, index) in jobs" :key="index" class="relative">
              <span
                class="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-zinc-900 bg-pink-600"
              ></span>
              <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ job.title }}</h3>
              <div
                class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mb-2"
              >
                <span class="flex items-center gap-1">
                  <Briefcase class="h-4 w-4" />
                  {{ job.company }}
                </span>
                <span class="flex items-center gap-1">
                  <Calendar class="h-4 w-4" />
                  {{ job.period }}
                </span>
              </div>
              <p class="text-base text-gray-600 dark:text-gray-300">{{ job.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
