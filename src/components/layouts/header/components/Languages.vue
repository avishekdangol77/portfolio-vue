<script setup lang="ts">
import profileConstants from '@/constants/profile/profile'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <div class="mt-6">
    <SectionLabel :label="$t('sidebar.languages')" />

    <div class="grid grid-cols-2 gap-2">
      <div
        v-for="language of profileConstants.LANGUAGES"
        :key="language.label"
        class="flex items-center justify-between px-3 h-10 rounded-lg ring-1 ring-inset ring-white/[0.06] bg-white/[0.02]"
      >
        <h6 class="text-white text-[12px]">{{ $t(`languages.${language.label}`) }}</h6>
        <span class="english text-[10.5px] text-zinc-500">{{ $t(`sidebar.levels.${language.level}`) }}</span>
      </div>
    </div>
  </div>
</template>
