<template>
  <div class="privacy-page max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <article class="privacy-card rounded-2xl border p-6 sm:p-9 lg:p-12">
      <header class="privacy-header text-center pb-8 mb-8 border-b">
        <img
          src="/works/docmask/icon-512.png"
          alt="DocMask app icon"
          class="w-16 h-16 rounded-2xl object-cover mx-auto mb-4 border"
        />
        <h1 class="text-3xl lg:text-4xl font-bold mb-2">Privacy Policy for DocMask</h1>
        <p class="privacy-muted">Effective Date: November 1, 2026 | Last Updated: December 7, 2026</p>
        <span class="privacy-badge inline-flex mt-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
          100% On-Device &amp; Offline
        </span>
      </header>

      <div class="privacy-highlight rounded-r-lg border-l-4 p-4 mb-8">
        <p><strong>Privacy Promise:</strong> DocMask (<code>com.docmask.app</code>) is engineered with a strict zero-data collection architecture. All document watermarking, image processing, PDF extractions, and vault storage occur 100% locally on your device. We do not collect, store, transmit, or sell any personal data or document content.</p>
      </div>

      <section>
        <h2>1. Information We Do Not Collect</h2>
        <p>DocMask operates entirely offline and locally on your Android device.</p>
        <ul>
          <li><strong>No Personal Data Collection:</strong> We do not collect names, email addresses, phone numbers, location data, or device identifiers.</li>
          <li><strong>No Document Uploads:</strong> Images, PDFs, watermarked exports, and local vault files are never uploaded to a cloud server or remote service.</li>
          <li><strong>No Analytics or Tracking:</strong> DocMask contains no advertising SDKs, tracking pixels, or third-party analytics frameworks.</li>
        </ul>
      </section>

      <section>
        <h2>2. On-Device Storage &amp; Data Processing</h2>
        <p>All application features operate strictly on local system storage:</p>
        <ul>
          <li><strong>Document Processing:</strong> Image rendering, PDF page extraction, and watermark application execute locally using on-device graphics APIs.</li>
          <li><strong>Local Vault &amp; Database:</strong> Watermarked documents and app settings are saved in private device storage using Room SQLite Database. This data is isolated and accessible only on your device.</li>
        </ul>
      </section>

      <section>
        <h2>3. Device Permissions Used</h2>
        <p>DocMask requests only the minimum Android permissions necessary to function:</p>
        <ul>
          <li><strong>Media / Storage Access (<code>READ_MEDIA_IMAGES</code>):</strong> Used exclusively to browse and select local images or PDFs for watermarking.</li>
          <li><strong>Camera Access (Optional):</strong> Used only if you choose to take a photo inside the app. Camera images and metadata are never transmitted off-device.</li>
        </ul>
      </section>

      <section>
        <h2>4. Third-Party Services</h2>
        <p>DocMask does not integrate with advertising networks, cloud storage providers, or tracking services. No user data is shared with third parties.</p>
      </section>

      <section>
        <h2>5. Children's Privacy</h2>
        <p>Because DocMask does not collect personal data from any user, it is designed to comply with applicable privacy protections, including COPPA and GDPR principles.</p>
      </section>

      <section>
        <h2>6. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. Changes will be reflected by updating the "Last Updated" date above.</p>
      </section>

      <section>
        <h2>7. Contact Us</h2>
        <p>If you have questions or concerns, contact us at:</p>
        <p><strong>Email:</strong> <a href="mailto:info@nexgraceia.com">info@nexgraceia.com</a></p>
        <p><strong>Developer:</strong> Nexgraceia / DocMask Team</p>
      </section>

      <footer class="privacy-footer mt-10 pt-6 border-t text-center">
        <p>&copy; 2026 DocMask (<code>com.docmask.app</code>). All rights reserved.</p>
      </footer>

      <router-link to="/works/docmask" class="privacy-back inline-flex items-center gap-2 mt-8 text-sm font-semibold">
        ← Back to DocMask
      </router-link>
    </article>
  </div>
</template>

<script>
export default {
  name: 'DocMaskPrivacy'
}
</script>

<style scoped>
.privacy-card {
  background: #fafdff;
  border-color: rgba(71, 85, 105, 0.16);
  box-shadow: 0 18px 50px rgba(51, 65, 85, 0.10);
}

.privacy-header,
.privacy-footer,
.privacy-card section h2 {
  border-color: rgba(71, 85, 105, 0.16);
}

.privacy-card section {
  margin-bottom: 28px;
}

.privacy-card section h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom-width: 1px;
}

.privacy-card p,
.privacy-card li {
  line-height: 1.75;
}

.privacy-card p {
  margin-bottom: 12px;
}

.privacy-card ul {
  margin-left: 20px;
  margin-bottom: 12px;
  list-style: disc;
}

.privacy-card li {
  margin-bottom: 6px;
}

.privacy-muted,
.privacy-footer,
.privacy-back {
  color: #64748b;
}

.privacy-badge {
  color: #166534;
  background: rgba(34, 197, 94, 0.10);
  border: 1px solid rgba(22, 101, 52, 0.30);
}

.privacy-highlight {
  background: rgba(14, 165, 233, 0.08);
  border-left-color: #0284c7;
}

.privacy-card a,
.privacy-back {
  color: #075985;
}

:root:not([data-theme="light"]) .privacy-card {
  background: #131d2d;
  border-color: rgba(125, 211, 252, 0.16);
}

:root:not([data-theme="light"]) .privacy-header,
:root:not([data-theme="light"]) .privacy-footer,
:root:not([data-theme="light"]) .privacy-card section h2 {
  border-color: rgba(125, 211, 252, 0.16);
}

:root:not([data-theme="light"]) .privacy-muted,
:root:not([data-theme="light"]) .privacy-footer,
:root:not([data-theme="light"]) .privacy-back {
  color: #a9b7c8;
}

:root:not([data-theme="light"]) .privacy-badge {
  color: #86efac;
  background: rgba(34, 197, 94, 0.10);
  border-color: rgba(134, 239, 172, 0.30);
}

:root:not([data-theme="light"]) .privacy-highlight {
  background: rgba(56, 189, 248, 0.08);
  border-left-color: #38bdf8;
}

:root:not([data-theme="light"]) .privacy-card a,
:root:not([data-theme="light"]) .privacy-back {
  color: #67d4ff;
}
</style>
