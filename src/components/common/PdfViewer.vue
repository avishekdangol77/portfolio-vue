<script lang="ts" setup>
/**
 * Renders a PDF inside the page with pdf.js, so it views the same in every
 * browser (an <iframe> PDF is downloaded instead of shown on phones and in
 * browsers set to "download PDFs"). Use inside a <Dialog> and mount it only
 * while the dialog is open (see FileViewer.vue), so pdf.js loads on demand.
 */
import {
  onBeforeUnmount, onMounted, ref, shallowRef, watch,
} from 'vue'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

const props = defineProps<{
  file: string,
  title?: string,
}>()

const pagesEl = ref<HTMLDivElement>()
const status = ref<'loading' | 'ready' | 'error'>('loading')
const pdf = shallowRef<PDFDocumentProxy>()
// True once the pages are drawn into the current container; the skeleton shows until then
const rendered = ref(false)
// Height / width of the first page, so the skeleton matches the document's shape (A4 landscape until known)
const pageRatio = ref(210 / 297)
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
  rendered.value = true
}

onMounted(async () => {
  try {
    const pdfjs = await import('pdfjs-dist')
    // eslint-disable-next-line import/no-unresolved -- Vite's ?url suffix
    const { default: workerUrl } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

    const doc = await pdfjs.getDocument({ url: props.file, isEvalSupported: false }).promise
    const { width, height } = (await doc.getPage(1)).getViewport({ scale: 1 })
    pageRatio.value = height / width
    pdf.value = doc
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
 *
 * A new container always starts empty, so forget any previous render
 * (guards against the dialog content being re-created while this stays alive).
 */
watch([pdf, pagesEl], ([doc, container]) => {
  resizeObserver?.disconnect()
  clearTimeout(resizeTimer)
  if (!doc || !container) return
  renderedWidth = 0
  rendered.value = false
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
      <!-- Certificate-shaped skeleton while the PDF loads and draws -->
      <div
        v-if="status !== 'error' && !rendered"
        role="status"
        class="pdf-skeleton relative w-full rounded ring-1 ring-white/[0.06] bg-white/[0.03] overflow-hidden"
        :style="{ aspectRatio: String(1 / pageRatio) }"
      >
        <span class="sr-only">Loading…</span>
        <div class="absolute inset-[4%] flex flex-col items-center">
          <div class="w-full flex justify-between items-start">
            <div class="w-[30%] space-y-[3%]">
              <Skeleton class="h-[0.9em] w-full rounded bg-white/[0.07]" />
              <Skeleton class="h-[0.9em] w-[70%] rounded bg-white/[0.07]" />
            </div>
            <Skeleton class="w-[11%] aspect-square rounded-full bg-white/[0.07]" />
          </div>

          <Skeleton class="mt-[5%] h-[1em] w-[22%] rounded-full bg-yellow/15" />
          <Skeleton class="mt-[2.5%] h-[1.1em] w-[62%] rounded bg-white/[0.07]" />
          <Skeleton class="mt-[4%] h-[2.2em] w-[42%] rounded bg-white/[0.09]" />
          <Skeleton class="mt-[4%] h-[1.3em] w-[30%] rounded bg-white/[0.08]" />
          <Skeleton class="mt-[4%] h-[0.8em] w-[70%] rounded bg-white/[0.06]" />
          <Skeleton class="mt-[1.5%] h-[0.8em] w-[58%] rounded bg-white/[0.06]" />

          <div class="mt-auto flex items-end gap-[6%] w-full justify-center">
            <Skeleton class="h-[2em] w-[18%] rounded bg-white/[0.07]" />
            <Skeleton class="w-[9%] aspect-square rounded-full bg-white/[0.07]" />
          </div>
        </div>
      </div>

      <p v-else-if="status === 'error'" class="english h-[30vh] grid place-items-center text-center text-zinc-400">
        <span>
          {{ $t('actions.pdf-error') }}
          <a :href="file" target="_blank" rel="noopener" class="text-yellow underline underline-offset-2">
            {{ $t('actions.open-in-new-tab') }}
          </a>
        </span>
      </p>

      <!-- Stays in the layout (empty until drawn) so its width can be measured -->
      <div
        ref="pagesEl"
        class="pdf-pages flex flex-col gap-4"
        :class="{ hidden: status === 'error' }"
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
