<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <section class="docmask-hero rounded-2xl border overflow-hidden mb-8">
      <img
        src="/works/docmask/feature-graphic.png"
        alt="DocMask 100% offline document watermarking"
        class="w-full aspect-[2.048/1] object-cover border-b"
      />
      <div class="grid lg:grid-cols-[auto_1fr] gap-6 items-center p-8 lg:p-10">
        <img
          src="/works/docmask/icon-512.png"
          alt="DocMask app icon"
          class="w-28 h-28 sm:w-36 sm:h-36 rounded-[28px] object-cover border shadow-xl"
        />
        <div>
          <span class="docmask-kicker inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.18em] mb-4">
            Offline Android app
          </span>
          <h1 class="text-3xl lg:text-5xl font-bold mb-3">DocMask</h1>
          <p class="text-lg leading-relaxed max-w-3xl">
            A private, on-device document watermarking app for images and PDFs.
          </p>
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
      <section class="docmask-panel rounded-2xl border p-6 lg:p-8">
        <h2 class="text-xl font-bold mb-4">About the app</h2>
        <p class="docmask-copy leading-relaxed mb-4">
          DocMask helps users apply watermarks locally to images and PDF documents. It includes document processing,
          PDF page extraction, watermark customization, and a private local vault for saved exports.
        </p>
        <p class="docmask-copy leading-relaxed">
          The app is designed around a strict offline-first privacy model. Processing and vault storage stay on the
          device, with no analytics, advertising SDKs, document uploads, or remote data collection.
        </p>

        <div class="grid sm:grid-cols-3 gap-3 mt-6">
          <div class="docmask-stat rounded-xl border p-4">
            <strong class="block text-lg">100%</strong>
            <span class="text-sm">On-device</span>
          </div>
          <div class="docmask-stat rounded-xl border p-4">
            <strong class="block text-lg">Offline</strong>
            <span class="text-sm">No uploads</span>
          </div>
          <div class="docmask-stat rounded-xl border p-4">
            <strong class="block text-lg">Android</strong>
            <span class="text-sm">Compose + Kotlin</span>
          </div>
        </div>
      </section>

      <aside class="docmask-panel rounded-2xl border p-6">
        <h2 class="text-xl font-bold mb-4">Links & resources</h2>
        <div class="space-y-3">
          <router-link
            to="/works/docmask/privacy"
            class="docmask-link flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-semibold"
          >
            <span>Privacy policy</span>
            <span aria-hidden="true">→</span>
          </router-link>
        </div>
      </aside>
    </div>

    <router-link to="/works" class="docmask-back inline-flex items-center gap-2 mt-8 text-sm font-semibold">
      ← Back to works
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'DocMask'
}
</script>

<style scoped>
.docmask-hero,
.docmask-panel {
  background: #fafdff;
  border-color: rgba(71, 85, 105, 0.16);
  box-shadow: 0 18px 50px rgba(51, 65, 85, 0.10);
}

.docmask-kicker {
  color: #075985;
  background: rgba(14, 165, 233, 0.10);
}

.docmask-copy,
.docmask-stat span,
.docmask-back {
  color: #53647a;
}

.docmask-stat,
.docmask-link {
  border-color: rgba(71, 85, 105, 0.16);
  background: #ffffff;
}

.docmask-link,
.docmask-back {
  color: #075985;
}

.docmask-link:hover {
  border-color: rgba(14, 165, 233, 0.38);
  background: #eff8ff;
}

:root:not([data-theme="light"]) .docmask-hero,
:root:not([data-theme="light"]) .docmask-panel,
:root:not([data-theme="light"]) .docmask-stat,
:root:not([data-theme="light"]) .docmask-link {
  background: #131d2d;
  border-color: rgba(125, 211, 252, 0.16);
}

:root:not([data-theme="light"]) .docmask-copy,
:root:not([data-theme="light"]) .docmask-stat span,
:root:not([data-theme="light"]) .docmask-back {
  color: #a9b7c8;
}

:root:not([data-theme="light"]) .docmask-link,
:root:not([data-theme="light"]) .docmask-kicker {
  color: #67d4ff;
}
</style>
