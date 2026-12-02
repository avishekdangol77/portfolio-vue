<script setup lang="ts">
import profileConstants from '@/constants/profile/profile'
import useLayoutStore from '@/stores/layout'
import SectionLabel from './SectionLabel.vue'

const layout = useLayoutStore()
</script>

<template>
  <div class="mt-6">
    <SectionLabel :label="$t('sidebar.stack')" />

    <div
      v-for="(group, index) of profileConstants.STACK"
      :key="group.key"
      class="mb-5 last:mb-0"
    >
      <div class="flex items-baseline justify-between">
        <h6 class="english text-white text-[12.5px] font-medium">
          {{ $t(`sidebar.stack-groups.${group.key}`) }}
        </h6>
        <span class="english-font-only text-[10.5px] text-zinc-600 tabular-nums">{{ group.items.length }}</span>
      </div>

      <!-- Animated accent line (successor of the old progress bars) -->
      <div class="relative h-[2px] mt-1.5 rounded-full bg-white/[0.05] overflow-hidden">
        <div
          class="stack-line"
          :class="{ 'is-animating': layout.preloaderDone }"
          :style="{ animationDelay: `${300 + index * 200}ms` }"
        />
      </div>

      <ul class="flex flex-wrap gap-1.5 mt-3">
        <li
          v-for="item of group.items"
          :key="item"
          class="english stack-chip"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.stack-line {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--yellow) 0%, rgba(255, 193, 7, .55) 70%, rgba(255, 193, 7, .15) 100%);
  transform-origin: left;
  transform: scaleX(0);
}

/* Starts once the preloader has gone, so the animation is actually seen */
.stack-line.is-animating {
  animation: stack-line-grow 1.5s cubic-bezier(.65, 0, .35, 1) forwards;
}

@keyframes stack-line-grow {
  to { transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .stack-line,
  .stack-line.is-animating {
    animation: none;
    transform: none;
  }
}

.stack-chip {
  font-size: 10.5px !important;
  line-height: 1;
  color: #b4b4bd;
  padding: 5px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .025);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07);
  transition: color .25s ease, box-shadow .25s ease;
  cursor: default;
}

.stack-chip:hover {
  color: #fff;
  box-shadow: inset 0 0 0 1px rgba(255, 193, 7, .45);
}
</style>
