<template>
  <div class="works-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <section class="works-intro rounded-2xl border p-8 lg:p-12 mb-8">
      <div class="max-w-3xl">
        <span class="works-kicker inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.18em] mb-4">
          Offline Studio
        </span>
        <h1 class="text-3xl lg:text-4xl font-bold mb-3">Independent Works</h1>
        <p class="text-base lg:text-lg leading-relaxed">
          Apps and experiments I am currently building outside my day-to-day work.
        </p>
      </div>
    </section>

    <div v-if="works.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <button
        v-for="(work, index) in works"
        :key="work.title"
        type="button"
        class="work-card text-left rounded-2xl border p-6 group"
        @click="openWork(index)"
        :aria-label="`Open ${work.title}`"
      >
        <div class="work-card-image rounded-xl mb-5 overflow-hidden">
          <img
            v-if="work.images?.[0]?.src"
            :src="work.images[0].src"
            :alt="work.images[0].alt || work.title"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <span class="font-mono text-sm">APP PREVIEW</span>
          </div>
        </div>
        <h2 class="text-xl font-semibold mb-2">{{ work.title }}</h2>
        <p class="work-card-description leading-relaxed line-clamp-3">{{ work.shortDescription }}</p>
        <span class="inline-flex items-center gap-2 mt-5 text-sm font-semibold">
          View project <span class="group-hover:translate-x-1 transition-transform">→</span>
        </span>
      </button>
    </div>

    <section v-else class="works-empty rounded-2xl border p-10 text-center">
      <div class="text-4xl mb-4" aria-hidden="true">⌁</div>
      <h2 class="text-xl font-semibold mb-2">More work is on the way</h2>
      <p>Independent projects will appear here when they are added.</p>
    </section>

    <div
      v-if="activeWorkIndex !== null"
      class="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      :aria-label="activeWork.title"
      @keydown.esc="closeWork"
    >
      <button
        type="button"
        class="work-modal-backdrop absolute inset-0"
        aria-label="Close project details"
        @click="closeWork"
      ></button>

      <article class="work-modal relative z-10 w-full max-w-6xl max-h-[92vh] rounded-2xl border overflow-hidden flex flex-col">
        <header class="work-modal-header flex items-start justify-between gap-4 p-5 sm:p-6 border-b shrink-0">
          <div>
            <span class="work-kicker text-xs font-semibold uppercase tracking-[0.18em]">Independent app</span>
            <h2 class="text-2xl sm:text-3xl font-bold mt-1">{{ activeWork.title }}</h2>
          </div>
          <button
            type="button"
            class="work-close shrink-0 w-10 h-10 rounded-full border text-2xl leading-none"
            @click="closeWork"
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <div class="overflow-y-auto">
          <div v-if="activeWork.images?.length" class="work-gallery grid grid-cols-1 sm:grid-cols-2 gap-3 p-5 sm:p-6 pb-0">
            <figure
              v-for="(image, imageIndex) in activeWork.images"
              :key="image.src || imageIndex"
              class="work-gallery-image overflow-hidden rounded-xl border"
            >
              <img :src="image.src" :alt="image.alt || `${activeWork.title} preview ${imageIndex + 1}`" class="w-full h-full object-cover" />
            </figure>
          </div>

          <div v-else class="p-5 sm:p-6 pb-0">
            <div class="work-gallery-placeholder rounded-xl border flex items-center justify-center">
              <span class="font-mono text-sm">APP SCREENSHOTS</span>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 p-5 sm:p-6">
            <section>
              <h3 class="text-lg font-semibold mb-3">About the app</h3>
              <p class="work-description leading-relaxed whitespace-pre-line">{{ activeWork.description }}</p>
            </section>

            <aside class="work-links rounded-xl border p-5">
              <h3 class="text-lg font-semibold mb-4">Links & resources</h3>
              <div v-if="activeWork.links?.length" class="space-y-3">
                <a
                  v-for="link in activeWork.links"
                  :key="`${link.label}-${link.url}`"
                  :href="link.url"
                  target="{{ link.url.startsWith('http') ? '_blank' : '_self' }}"
                  :rel="link.url.startsWith('http') ? 'noopener noreferrer' : undefined"
                  class="work-link flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-semibold"
                >
                  <span>{{ link.label }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p v-else class="text-sm">No links have been added yet.</p>
            </aside>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script>
import works from '../../data/works.json'

export default {
  name: 'Works',
  data() {
    return {
      works,
      activeWorkIndex: null
    }
  },
  computed: {
    activeWork() {
      return this.activeWorkIndex !== null ? this.works[this.activeWorkIndex] : null
    }
  },
  watch: {
    activeWorkIndex(value) {
      document.body.style.overflow = value !== null ? 'hidden' : ''
    }
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown)
    document.body.style.overflow = ''
  },
  methods: {
    openWork(index) {
      this.activeWorkIndex = index
    },
    closeWork() {
      this.activeWorkIndex = null
    },
    handleKeydown(event) {
      if (event.key === 'Escape') this.closeWork()
    }
  }
}
</script>

<style scoped>
.works-intro,
.works-empty,
.work-card,
.work-modal,
.work-links,
.work-gallery-image,
.work-link {
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease, background-color 180ms ease;
}

.works-intro,
.works-empty,
.work-modal {
  background: rgba(255, 255, 255, 0.82);
  border-color: rgba(71, 85, 105, 0.16);
  box-shadow: 0 18px 50px rgba(51, 65, 85, 0.10);
}

.works-kicker,
.work-kicker {
  color: #075985;
  background: rgba(14, 165, 233, 0.10);
}

.work-card {
  background: #ffffff;
  border-color: rgba(71, 85, 105, 0.16);
  box-shadow: 0 12px 32px rgba(51, 65, 85, 0.08);
  cursor: pointer;
}

.work-card:hover {
  transform: translateY(-4px);
  border-color: rgba(14, 165, 233, 0.38);
  box-shadow: 0 18px 42px rgba(14, 165, 233, 0.10);
}

.work-card-image,
.work-gallery-placeholder {
  height: 190px;
  background:
    linear-gradient(145deg, rgba(14, 165, 233, 0.12), rgba(124, 58, 237, 0.08)),
    #edf4f9;
  border: 1px solid rgba(71, 85, 105, 0.12);
  color: #64748b;
}

.work-card-description,
.work-description,
.works-empty p {
  color: #53647a;
}

.work-modal-backdrop {
  background: rgba(15, 23, 42, 0.68);
  backdrop-filter: blur(8px);
}

.work-modal {
  background: #fafdff;
}

.work-modal-header,
.work-gallery-image,
.work-links,
.work-link,
.work-close {
  border-color: rgba(71, 85, 105, 0.16);
}

.work-close {
  background: #edf2f7;
  color: #334155;
}

.work-close:hover {
  color: #075985;
  border-color: rgba(14, 165, 233, 0.38);
}

.work-gallery-image {
  height: 280px;
  background: #edf4f9;
}

.work-gallery-placeholder {
  height: 300px;
}

.work-links {
  background: #f4f8fb;
}

.work-link {
  color: #075985;
  background: #ffffff;
}

.work-link:hover {
  border-color: rgba(14, 165, 233, 0.38);
  background: #eff8ff;
}

:root:not([data-theme="light"]) .works-intro,
:root:not([data-theme="light"]) .works-empty,
:root:not([data-theme="light"]) .work-modal {
  background: #131d2d;
  border-color: rgba(125, 211, 252, 0.16);
  box-shadow: 0 18px 50px rgba(2, 8, 23, 0.28);
}

:root:not([data-theme="light"]) .work-card {
  background: #101725;
  border-color: rgba(125, 211, 252, 0.16);
}

:root:not([data-theme="light"]) .work-card-description,
:root:not([data-theme="light"]) .work-description,
:root:not([data-theme="light"]) .works-empty p {
  color: #a9b7c8;
}

:root:not([data-theme="light"]) .work-modal-header,
:root:not([data-theme="light"]) .work-gallery-image,
:root:not([data-theme="light"]) .work-links,
:root:not([data-theme="light"]) .work-link,
:root:not([data-theme="light"]) .work-close {
  border-color: rgba(125, 211, 252, 0.16);
}

:root:not([data-theme="light"]) .work-close,
:root:not([data-theme="light"]) .work-links,
:root:not([data-theme="light"]) .work-link {
  background: #101725;
  color: #eaf6ff;
}

:root:not([data-theme="light"]) .work-gallery-placeholder,
:root:not([data-theme="light"]) .work-gallery-image,
:root:not([data-theme="light"]) .work-card-image {
  background: #0b1220;
  color: #7f90a5;
}

@media (min-width: 640px) {
  .work-gallery-image:first-child:nth-last-child(1) {
    grid-column: 1 / -1;
  }
}
</style>
