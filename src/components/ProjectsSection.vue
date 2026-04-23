<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'
interface Project {
  title: string
  category: string
  description: string
  image: string
  tech: string[]
  link: string
}

const projects: Project[] = [
  {
    title: 'Pharmacy Dataset',
    category: 'Data Analysis',
    description:
      'This project analyzes retail pharmacy over-the-counter (OTC) sales data and presents key business insights through an interactive Excel dashboard. The goal is to help pharmacy managers and business owners understand sales performance, identify revenue-driving products and categories, and make informed inventory and sales decisions.',
    image: '/images/pharmacy_project.jpg',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    link: 'https://github.com/abena-cica/pharmacy_over-the-counter_sales',
  },
  {
    title: 'Marketing Campaign Performance Analysis Dataset',
    category: 'Data Analysis',
    description:
      'This project analyzes marketing campaign performance using Excel to evaluate key metrics such as impressions, clicks, conversion rate, acquisition cost, and ROI. The goal is to understand campaign effectiveness across channels, locations, and campaign types.',
    image: '/images/marketing_project.jpg',
    tech: ['Power BI', 'SQL', 'DAX', 'Azure'],
    link: 'https://github.com/abena-cica/marketing_campaign_performance_analysis',
  },
  {
    title: 'Customer Behaviour Analysis',
    category: 'Data Analysis',
    description:
      'Analyzed customer behaviour data to identify trends and patterns, resulting in a 20% increase in sales through targeted interventions.',
    image: '/images/customer_analysis_project.jpg',
    tech: ['Python', 'SQL', 'Airflow', 'BigQuery'],
    link: 'https://github.com/abena-cica/customer_behaviour_analysis',
  },
 {
  title: 'Automated Invoice Generation System',
  category: 'Automation / Data Analysis',
  description:
    'Developed an Excel-based automated invoice system with PDF export, WhatsApp sharing, and real-time sales tracking, improving efficiency and reducing manual processing time by over 60%.',
  image: '/images/invoice-screenshot.png',
  tech: ['Excel', 'VBA', 'Automation'],
  link: 'https://github.com/abena-cica/Invoice-Automation-System',
},
{
  title: 'Automated Receipt Generator System',
  category: 'Automation / Data Analysis',
  description:
    'Built an automated receipt generation system in Excel with structured transaction tracking and PDF export, enhancing accuracy and reducing manual errors by approximately 50%.',
  image: '/images/receipt-screenshot.png',
  tech: ['Excel', 'Data Tracking', 'Automation'],
  link: 'https://github.com/abena-cica/receipt-generator-system',
},
]
</script>

<template>
  <section id="projects" class="py-24 bg-white dark:bg-black">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center mb-16">
        <h2
          id="projects-heading"
          class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
        >
          Selected Case Studies
        </h2>
        <p class="mt-4 text-lg text-gray-600 dark:text-gray-300">
          High-impact projects demonstrating analytical and technical capabilities.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="project in projects"
          :key="project.title"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-zinc-900 hover:shadow-lg transition-all duration-300"
        >
          <div class="aspect-video overflow-hidden bg-gray-200 dark:bg-gray-800">
            <img
              :src="project.image"
              :alt="`${project.title} preview`"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div class="flex flex-1 flex-col p-6">
            <h3 class="mt-2 text-xl font-bold text-gray-900 dark:text-white">
              <a :href="project.link">
                <span class="absolute inset-0"></span>
                {{ project.title }}
              </a>
            </h3>

            <p class="text-sm text-pink-600 dark:text-pink-400 mt-1 mb-4">{{ project.category }}</p>

            <p class="flex-auto text-base text-gray-600 dark:text-gray-300 mb-4">
              {{ project.description }}
            </p>

            <div class="flex flex-wrap gap-2 mt-auto">
              <span
                v-for="tag in project.tech"
                :key="tag"
                class="inline-flex items-center rounded-sm bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-400"
                >{{ tag }}</span
              >
            </div>

            <div
              class="mt-6 flex items-center gap-1 text-sm font-semibold text-pink-600 dark:text-pink-400 group-hover:text-pink-500"
            >
              View Details
              <ExternalLink class="h-4 w-4" />
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
