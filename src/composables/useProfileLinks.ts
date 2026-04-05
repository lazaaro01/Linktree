import { computed } from 'vue'

import { links, profile, socialLinks } from '@/assets/profile'

export function useProfileLinks() {
  const orderedLinks = computed(() => links)
  const orderedSocialLinks = computed(() => socialLinks)

  return {
    profile,
    orderedLinks,
    orderedSocialLinks
  }
}