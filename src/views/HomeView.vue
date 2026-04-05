<template>
  <main class="relative isolate min-h-screen overflow-hidden px-4 py-8 sm:px-6">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_55%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-3xl"
      aria-hidden="true"
    />

    <section class="mx-auto flex min-h-screen w-full max-w-xl items-center justify-center">
      <div
        class="w-full rounded-[2rem] border border-white/12 bg-slate-950/60 px-4 py-8 shadow-[0_25px_80px_rgba(2,6,23,0.65)] backdrop-blur-2xl sm:px-6 sm:py-10"
      >
        <div class="space-y-8">
          <ProfileHeader
            :image="profile.image"
            :name="profile.name"
            :subtitle="profile.subtitle"
          />

          <div class="space-y-4">
            <LinkItem
              v-for="(link, index) in orderedLinks"
              :key="link.label"
              :item="link"
              :index="index"
            />
          </div>

          <SocialFooter :items="orderedSocialLinks" />
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import LinkItem from '@/components/LinkItem.vue'
import ProfileHeader from '@/components/ProfileHeader.vue'
import SocialFooter from '@/components/SocialFooter.vue'
import { useProfileLinks } from '@/composables/useProfileLinks'

const { profile, orderedLinks, orderedSocialLinks } = useProfileLinks()
</script>