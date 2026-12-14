<template>
  <PageHero badge="404" title="Page not found" sub="This page does not exist or has moved.">
    <template #actions>
      <RouterLink class="page-action" to="/">Go to homepage</RouterLink>
      <a class="page-action" href="/docs/">Open documentation</a>
    </template>
  </PageHero>
</template>

<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import { usePageMeta } from '@/composables/usePageMeta'
usePageMeta('notFound')
</script>
