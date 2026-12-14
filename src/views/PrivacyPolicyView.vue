<template>
  <PageHero badge="SynApp" title="Privacy Policy" sub="The policy is currently unavailable. Please contact our team for information about how your data is handled.">
    <template #actions>
      <RouterLink class="page-action" to="/contact/">Contact the team</RouterLink>
    </template>
  </PageHero>
</template>

<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import { usePageMeta } from '@/composables/usePageMeta'
usePageMeta('privacy')
</script>
