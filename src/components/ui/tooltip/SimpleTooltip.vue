<script setup lang="ts">
import Tooltip from './Tooltip.vue'
import TooltipContent from './TooltipContent.vue'
import TooltipTrigger from './TooltipTrigger.vue'

/**
 * The site's tooltip, used in place of the browser's `title` tooltip.
 * Wraps a single element: `<SimpleTooltip content="…"><a …/></SimpleTooltip>`.
 * With no content it renders the element alone.
 */
defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  content?: string | null,
  side?: 'top' | 'right' | 'bottom' | 'left',
}>(), {
  content: null,
  side: 'top',
})
</script>

<template>
  <Tooltip v-if="content">
    <!-- Attributes passed to this component (e.g. from a DialogTrigger) go on to the wrapped element -->
    <TooltipTrigger as-child v-bind="$attrs">
      <slot />
    </TooltipTrigger>

    <TooltipContent :side="side" :side-offset="6" class="english">
      <slot name="content">{{ content }}</slot>
    </TooltipContent>
  </Tooltip>

  <slot v-else />
</template>
