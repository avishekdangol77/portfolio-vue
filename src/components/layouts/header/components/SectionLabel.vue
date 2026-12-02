<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <!-- Small heading with a hairline running to the edge: "Stack ────────" -->
  <div class="flex items-center gap-3 mb-3">
    <span class="english text-[10.5px] font-medium tracking-wide text-zinc-500 shrink-0">{{ label }}</span>
    <span class="h-px flex-1 bg-white/[0.06]" />
    <slot />
  </div>
</template>
