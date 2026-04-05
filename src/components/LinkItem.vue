<template>
  <a
    :href="item.url"
    target="_blank"
    rel="noopener noreferrer"
    class="group block"
    :style="{ animationDelay: `${index * 90}ms` }"
  >
    <Card
      :pt="{
        root: {
          class: 'animate-[fade-up_0.6s_ease-out_both] overflow-hidden rounded-3xl border border-white/15 bg-slate-900/70 shadow-[0_12px_35px_rgba(15,23,42,0.45)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-cyan-300/40 hover:bg-slate-800/85 hover:shadow-[0_18px_45px_rgba(34,211,238,0.18)]'
        },
        body: { class: 'px-4 py-4 sm:px-5' },
        content: { class: 'p-0' }
      }"
    >
      <template #content>
        <div class="flex items-center gap-4">
          <div
            class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-100 transition duration-300 group-hover:bg-cyan-300/25 group-hover:text-white"
          >
            <i :class="[item.icon, 'text-lg']" aria-hidden="true" />
          </div>

          <div class="min-w-0 flex-1">
            <p
              class="text-sm font-semibold leading-5 tracking-[0.01em] text-slate-50 transition duration-300 group-hover:text-white sm:text-base"
            >
              {{ item.label }}
            </p>
          </div>

          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-300 transition duration-300 group-hover:bg-white/8 group-hover:text-white"
            aria-hidden="true"
          >
            <i class="pi pi-ellipsis-h text-sm" />
          </div>
        </div>
      </template>
    </Card>
  </a>
</template>

<script setup lang="ts">
import Card from 'primevue/card'

import type { LinkItemData } from '@/types/link'

defineProps<{
  item: LinkItemData
  index: number
}>()
</script>
