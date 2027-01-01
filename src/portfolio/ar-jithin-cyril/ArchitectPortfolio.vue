<template>
  <div class="ar-portfolio">
    <header class="portfolio-header">
      <a class="wordmark" href="#top" aria-label="Jithin Cyril portfolio home">
        <span class="wordmark-icon" aria-hidden="true">JC</span>
        <span>Jithin Cyril <small>Architect</small></span>
      </a>
      <nav aria-label="Portfolio navigation">
        <a href="#work">Selected work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a class="header-index" href="#work">Portfolio <span>↘</span></a>
    </header>

    <div id="top" class="portfolio-content">
      <section class="hero" aria-labelledby="hero-title">
        <img class="hero-image" :src="heroImage" alt="Landscape view of Clinique La Prairie Health Resort at AMAALA" />
        <div class="hero-shade"></div>
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> Architecture · Workplace · Living</p>
          <h1 id="hero-title">Jithin<br /><em>Cyril.</em></h1>
          <div class="hero-bottom">
            <p>Designing places for people,<br />from first sketch to finer detail.</p>
            <a class="circle-link" href="#work" aria-label="Explore selected work">↓</a>
          </div>
        </div>
        <p class="hero-caption">Selected work <span>India · UAE · Saudi Arabia</span></p>
      </section>

      <section id="work" class="work-section" aria-labelledby="work-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow section-eyebrow">01 / Selected work</p>
            <h2 id="work-title">Spaces with<br /><em>a point of view.</em></h2>
          </div>
          <p class="section-intro">
            A selection of workplace, hospitality and residential projects across India and the Middle East.
            Each one starts with its own context, people and possibilities.
          </p>
        </div>

        <div class="project-grid">
          <article
            v-for="(project, index) in projects"
            :key="project.number"
            class="project-card"
            :class="{ 'project-card-wide': index === 4 || index === 6 }"
          >
            <a class="project-image-link" :href="`#project-${project.number}`" :aria-label="`View ${project.name}`">
              <img :src="project.image" :alt="`${project.name} architectural visualization`" loading="lazy" />
              <span class="project-open" aria-hidden="true">↗</span>
            </a>
            <div class="project-meta">
              <p class="project-category">{{ project.category }} <span>·</span> {{ project.location }}</p>
              <h3 :id="`project-${project.number}`">{{ project.name }}</h3>
              <p class="project-description">{{ project.description }}</p>
            </div>
            <span class="project-number">{{ project.number }}</span>
          </article>
        </div>
      </section>

      <section id="about" class="about-section" aria-labelledby="about-title">
        <div class="about-label">
          <p class="eyebrow section-eyebrow">02 / The practice</p>
          <span class="about-stamp" aria-hidden="true">JC<br />—</span>
        </div>
        <div class="about-copy">
          <h2 id="about-title">Curious by nature.<br /><em>Grounded in craft.</em></h2>
          <p class="about-lede">
            I’m Jithin Cyril, an architect with nine years of experience creating thoughtful spaces across
            workplace, residential and hospitality projects.
          </p>
          <p>
            My work moves between the big picture and the small decisions that make a place feel considered.
            From early design studies and planning to coordinated models and project documentation, I enjoy
            helping ideas become places people can connect with.
          </p>
          <div class="about-details">
            <div>
              <span class="detail-label">Focus</span>
              <p>Architecture, planning<br />&amp; design coordination</p>
            </div>
            <div>
              <span class="detail-label">Across</span>
              <p>India · UAE<br />Saudi Arabia</p>
            </div>
            <div>
              <span class="detail-label">Tools</span>
              <p>{{ software.join(' · ') }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section" aria-labelledby="contact-title">
        <p class="eyebrow section-eyebrow">03 / Get in touch</p>
        <h2 id="contact-title">Have a place<br />in mind<span>?</span></h2>
        <a class="contact-link" href="mailto:ar.jithincyril@gmail.com">
          ar.jithincyril@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div class="contact-bottom">
          <span>Jithin Cyril · Architect</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </section>
    </div>

    <footer class="portfolio-footer">
      <span>© {{ currentYear }} Jithin Cyril</span>
      <span>Selected architectural work</span>
      <a href="#top">JC / ↑</a>
    </footer>
  </div>
</template>

<script>
import heroImage from './assets/hero-clinique.webp'
import { projects, software } from './projects'
import './portfolio.css'

export default {
  name: 'ArchitectPortfolio',
  data() {
    return {
      heroImage,
      projects,
      software,
      currentYear: new Date().getFullYear()
    }
  },
  mounted() {
    document.title = 'Jithin Cyril | Architect'
  },
  beforeUnmount() {
    document.title = 'Jithin Sebastian'
  }
}
</script>
