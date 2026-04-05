<template>
  <footer class="animate-[fade-up_0.8s_ease-out_0.35s_both]">
    <div class="flex items-center justify-center gap-3">
      <a
        v-for="social in items"
        :key="social.label"
        :href="social.url"
        :aria-label="social.label"
        target="_blank"
        rel="noopener noreferrer"
        class="group"
      >
        <Button
          rounded
          text
          severity="secondary"
          :pt="{
            root: {
              class: 'h-12 w-12 rounded-full border border-white/10 bg-white/6 text-slate-200 shadow-[0_10px_28px_rgba(15,23,42,0.3)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/12 hover:text-white'
            }
          }"
        >
          <i :class="[social.icon, 'text-lg']" aria-hidden="true" />
        </Button>
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import Button from 'primevue/button'

import type { SocialLinkData } from '@/types/link'

defineProps<{
  items: SocialLinkData[]
}>()
</script>