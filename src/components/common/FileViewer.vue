<script lang="ts" setup>
import { computed, ref } from 'vue'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import RecommendationViewer from '@/views/home/components/RecommendationViewer.vue'
import type { Recommendation } from '@/constants/home/types'
import PdfViewer from './PdfViewer.vue'

const props = defineProps<{
  file: string | null,
  recommendation?: Recommendation | null,
  type: 'recommendation' | 'certificate',
  fancyboxTag?: string,
  title?: string,
}>()

// PDFs open in our own pdf.js viewer; images keep using Fancybox
const isPdf = computed(() => !!props.file && /\.pdf($|[?#])/i.test(props.file))

// Mount the PDF viewer only while the dialog is open, so pdf.js and the
// PDF itself are fetched on click rather than when the page loads
const open = ref(false)
</script>

<template>
  <!-- File viewer modal starts -->
  <Dialog v-if="file || recommendation" v-model:open="open">
    <DialogTrigger>
      <Button
        variant="link"
        class="arrow-btn text-yellow text-[12px] transition ease-in duration-300 font-semibold hover:no-underline p-0"
        :data-fancybox="isPdf ? undefined : (fancyboxTag || '')"
        :data-src="isPdf ? undefined : file"
      >
        {{ type === 'recommendation' ? $t('actions.recommendation') : $t('actions.certificate') }}
      </Button>
    </DialogTrigger>

    <RecommendationViewer
      v-if="recommendation"
      :recommendation="recommendation"
    />

    <PdfViewer
      v-else-if="file && isPdf && open"
      :file="file"
      :title="title"
    />
  </Dialog>
</template>
