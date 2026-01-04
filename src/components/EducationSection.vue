<script setup lang="ts">
  import { Award } from 'lucide-vue-next'
  const education = [
    {
      degree: "Master's in Human Resources Management/Personnel Administration",
      school: 'University of Ghana',
      period: 'September 2024 - September 2025',
      description: 'Project management and presentation skills',
    },
    {
      degree: 'Bachelor of Arts in Geography and Resource Development with Sociology',
      school: 'University of Ghana',
      period: 'July 2019 - July 2023',
      description: 'Geography and Resource Development with Sociology',
    },
  ]

  const certifications = [
    {
      name: 'E-commerce and Digital Marketing Certification',
      issuer: 'Institute Of Modern Technologies (IMT GHANA)',
      date: '2021',
    },
    {
      name: 'Data Analysis (MS Excel, PowerBI)',
      issuer: 'Institute Of Modern Technologies (IMT GHANA)',
      date: '2025',
    },
    {
      name: 'Data Analysis with Python & SQL',
      issuer: 'Div Technologies',
      date: '2025',
    },
  ]
</script>

<template>
  <section id="education" class="py-24 bg-white dark:bg-black">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <!-- Education -->
        <div>
          <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-12"
          >
            Education
          </h2>
          <div class="space-y-12">
            <div
              v-for="(edu, index) in education"
              :key="index"
              class="relative pl-8 border-l-2 border-primary/20"
            >
              <div
                class="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-pink-600 ring-4 ring-white dark:ring-black"
              ></div>
              <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ edu.degree }}</h3>
              <p class="text-sm font-medium text-pink-600 dark:text-pink-400 mb-2">
                {{ edu.school }} • {{ edu.period }}
              </p>
              <p class="text-base text-gray-600 dark:text-gray-300">{{ edu.description }}</p>
            </div>
          </div>
        </div>

        <!-- Certifications -->
        <div>
          <h2
            class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-12"
          >
            Certifications
          </h2>
          <div class="grid grid-cols-1 gap-6">
            <div
              v-for="(cert, index) in certifications"
              :key="index"
              class="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-zinc-900 flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div
                class="h-12 w-12 flex-shrink-0 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400"
              >
                <Award class="h-6 w-6" />
              </div>
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white">{{ cert.name }}</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ cert.issuer }} • {{ cert.date }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
