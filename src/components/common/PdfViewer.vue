<script lang="ts" setup>
/**
 * Renders a PDF inside the page with pdf.js, so it views the same in every
 * browser (an <iframe> PDF is downloaded instead of shown on phones and in
 * browsers set to "download PDFs"). Use inside a <Dialog>; pdf.js is
 * loaded only when the dialog first opens.
 */
import {
  onBeforeUnmount, onMounted, ref, shallowRef, watch,
} from 'vue'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'

const props = defineProps<{
  file: string,
  title?: string,
}>()

const pagesEl = ref<HTMLDivElement>()
const status = ref<'loading' | 'ready' | 'error'>('loading')
const pdf = shallowRef<PDFDocumentProxy>()
let renderedWidth = 0
let resizeObserver: ResizeObserver | undefined
let resizeTimer: ReturnType<typeof setTimeout> | undefined

/** Draw every page as a canvas that fills the container width, sharp on high-DPI screens */
const renderPages = async () => {
  const container = pagesEl.value
  const doc = pdf.value
  if (!container || !doc) return

  const width = container.clientWidth
  if (!width || width === renderedWidth) return
  renderedWidth = width

  const outputScale = window.devicePixelRatio || 1
  const canvases: Array<HTMLCanvasElement> = []

  for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
    // eslint-disable-next-line no-await-in-loop
    const page = await doc.getPage(pageNumber)
    const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width })

    const canvas = document.createElement('canvas')
    canvas.width = Math.floor(viewport.width * outputScale)
    canvas.height = Math.floor(viewport.height * outputScale)
    canvas.style.width = '100%'
    canvas.className = 'pdf-page'

    const context = canvas.getContext('2d')
    if (context) {
      // eslint-disable-next-line no-await-in-loop
      await page.render({
        canvasContext: context,
        viewport,
        transform: outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined,
      }).promise
    }
    canvases.push(canvas)
  }

  container.replaceChildren(...canvases)
}

onMounted(async () => {
  try {
    const pdfjs = await import('pdfjs-dist')
    // eslint-disable-next-line import/no-unresolved -- Vite's ?url suffix
    const { default: workerUrl } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

    pdf.value = await pdfjs.getDocument({ url: props.file, isEvalSupported: false }).promise
    status.value = 'ready'
  } catch (error) {
    console.error('[PdfViewer] Could not load', props.file, error)
    status.value = 'error'
  }
})

/**
 * The dialog renders its content through a portal a moment after this component
 * mounts, so wait until both the document and the pages container exist.
 * The observer's first callback does the initial render; later ones handle resizes.
 */
watch([pdf, pagesEl], ([doc, container]) => {
  if (!doc || !container) return
  resizeObserver?.disconnect()
  resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      renderPages().catch(error => {
        console.error('[PdfViewer] Could not render', props.file, error)
        status.value = 'error'
      })
    }, renderedWidth ? 200 : 0)
  })
  resizeObserver.observe(container)
})

onBeforeUnmount(() => {
  clearTimeout(resizeTimer)
  resizeObserver?.disconnect()
  pdf.value?.destroy()
})
</script>

<template>
  <DialogContent class="max-w-4xl w-[94vw] max-h-[92vh] p-0 gap-0 overflow-hidden border-white/10 flex flex-col">
    <header class="flex items-center gap-4 pl-5 pr-12 h-14 border-b border-white/[0.06] shrink-0">
      <DialogTitle class="english text-[13px] font-semibold text-white truncate">
        {{ title || $t('actions.certificate') }}
      </DialogTitle>

      <a
        :href="file"
        target="_blank"
        rel="noopener"
        class="english ml-auto shrink-0 text-[12px] text-zinc-400 hover:text-yellow transition-colors duration-300"
      >
        <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="mr-1" />
        {{ $t('actions.open-in-new-tab') }}
      </a>
    </header>

    <div class="overflow-auto p-4 md:p-6 bg-[#15151d]">
      <div v-if="status === 'loading'" class="h-[50vh] grid place-items-center text-zinc-400">
        <Spinner />
      </div>

      <p v-else-if="status === 'error'" class="english h-[30vh] grid place-items-center text-center text-zinc-400">
        <span>
          {{ $t('actions.pdf-error') }}
          <a :href="file" target="_blank" rel="noopener" class="text-yellow underline underline-offset-2">
            {{ $t('actions.open-in-new-tab') }}
          </a>
        </span>
      </p>

      <div
        ref="pagesEl"
        class="pdf-pages flex flex-col gap-4"
        :class="{ hidden: status !== 'ready' }"
      />
    </div>
  </DialogContent>
</template>

<style scoped>
.pdf-pages :deep(.pdf-page) {
  display: block;
  border-radius: 4px;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, .6);
  background: #fff;
}
</style>
