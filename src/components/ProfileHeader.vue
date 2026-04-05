<template>
  <section
    class="animate-[fade-up_0.7s_ease-out] text-center"
    aria-label="Perfil"
  >
    <div class="relative mx-auto mb-5 w-fit">
      <div
        class="absolute inset-0 -z-10 rounded-full bg-cyan-400/30 blur-2xl"
        aria-hidden="true"
      />
      <Avatar
        :image="image"
        :pt="{
          image: { class: 'object-cover' },
          root: { class: 'h-28 w-28 border-4 border-white/12 shadow-[0_18px_45px_rgba(14,165,233,0.25)]' }
        }"
        shape="circle"
        size="xlarge"
      />
    </div>
    <div class="space-y-2">
      <h1 class="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {{ name }}
      </h1>
      <p class="mx-auto max-w-sm text-sm leading-6 text-slate-300 sm:text-base">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import Avatar from 'primevue/avatar'

defineProps<{
  image: string
  name: string
  subtitle: string
}>()
</script>