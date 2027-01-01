<template>
  <div class="app-shell min-h-screen flex flex-col">
    <!-- Header -->
    <header v-if="!isStandaloneRoute && (!isWorksRoute || worksLayout.showHeader)" class="app-header shadow-lg border-b sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo/Name -->
          <div class="flex items-center">
            <router-link
              to="/"
              class="flex items-center whitespace-nowrap text-xl font-bold text-white"
              @click.prevent="goHome"
            >
              <span class="brand-mark" aria-hidden="true">JS</span>
              Jithin Sebastian
            </router-link>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center space-x-8">
            <router-link
              to="/"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-white bg-blue-900/40"
              exact-active-class="text-white bg-blue-900/40"
              @click.prevent="goHome"
            >
              Home
            </router-link>
            <router-link
              to="/experience"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-white bg-blue-900/40"
              exact-active-class="text-white bg-blue-900/40"
            >
              Experience
            </router-link>
            <a
              href="/#skills"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Skills
            </a>
            <router-link
              to="/projects"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-white bg-blue-900/40"
              exact-active-class="text-white bg-blue-900/40"
            >
              Projects
            </router-link>
            <router-link
              to="/awards"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-white bg-blue-900/40"
              exact-active-class="text-white bg-blue-900/40"
            >
              Awards
            </router-link>
            <a
              href="/#contact"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Contact
            </a>
            <button
              type="button"
              class="theme-toggle"
              @click="toggleTheme"
              :aria-label="theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'"
              :title="theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'"
            >
              <svg v-if="theme === 'light'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
              <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path stroke-linecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
              </svg>
            </button>
          </nav>

          <!-- Mobile controls -->
          <div class="md:hidden flex items-center gap-2">
            <button
              type="button"
              class="theme-toggle"
              @click="toggleTheme"
              :aria-label="theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'"
            >
              <svg v-if="theme === 'light'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
              <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path stroke-linecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
              </svg>
            </button>
            <button
              @click="toggleMobileMenu"
              class="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              :aria-expanded="isMobileMenuOpen"
              aria-label="Toggle navigation"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div v-if="isMobileMenuOpen" class="md:hidden border-t border-slate-700 py-4">
          <nav class="flex flex-col space-y-2">
            <router-link
              to="/"
              @click.prevent="goHome"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-400 bg-blue-900/20"
            >
              Home
            </router-link>
            <router-link
              to="/experience"
              @click="closeMobileMenu"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-400 bg-blue-900/20"
            >
              Experience
            </router-link>
            <a
              href="/#skills"
              @click="closeMobileMenu"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Skills
            </a>
            <router-link
              to="/projects"
              @click="closeMobileMenu"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-400 bg-blue-900/20"
            >
              Projects
            </router-link>
            <router-link
              to="/awards"
              @click="closeMobileMenu"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-blue-400 bg-blue-900/20"
            >
              Awards
            </router-link>
            <a
              href="/#contact"
              @click="closeMobileMenu"
              class="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <transition name="page" mode="out-in">
        <router-view />
      </transition>
    </main>

    <!-- Footer -->
    <footer v-if="!isStandaloneRoute && (!isWorksRoute || worksLayout.showFooter)" class="app-footer text-slate-300 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-sm">&copy; 2026 Jithin Sebastian. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
import { trackVisitor } from './utils/analytics'
import worksData from './data/works.json'

export default {
  name: 'App',
  computed: {
    isStandaloneRoute() {
      return this.$route.meta.standalone === true
    },
    isWorksRoute() {
      return this.$route.path === '/works' || this.$route.path.startsWith('/works/')
    },
    worksLayout() {
      return worksData.layout
    }
  },
  data() {
    return {
      isMobileMenuOpen: false,
      theme: document.documentElement.dataset.theme || 'dark'
    }
  },
  mounted() {
    this.applyTheme(this.theme)
    if (!this.isStandaloneRoute) trackVisitor()
  },
  methods: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      this.applyTheme(this.theme)
    },
    applyTheme(theme) {
      document.documentElement.dataset.theme = theme
      document.documentElement.style.colorScheme = theme
      localStorage.setItem('theme', theme)
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },
    goHome() {
      // Navigate to the root route and scroll to the top even if already on Home
      this.closeMobileMenu()
      this.$router
        .push({ path: '/' })
        .catch(() => {})
      this.scrollToTop()
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style>
/* Add your global styles here */
</style>

