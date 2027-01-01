import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Projects from '../components/Projects.vue'
import Experience from '../components/Experience.vue'
import Awards from '../components/Awards.vue'
import Works from '../components/works/Works.vue'
import DocMask from '../components/works/docmask/DocMask.vue'
import DocMaskPrivacy from '../components/works/docmask/DocMaskPrivacy.vue'
import ArchitectPortfolio from '../portfolio/ar-jithin-cyril/ArchitectPortfolio.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/experience', name: 'Experience', component: Experience },
    { path: '/projects', name: 'Projects', component: Projects },
    { path: '/awards', name: 'Awards', component: Awards },
    { path: '/works', name: 'Works', component: Works }, // Registered hidden route
    { path: '/works/docmask/privacy', name: 'DocMaskPrivacy', component: DocMaskPrivacy },
    { path: '/works/docmask', name: 'DocMask', component: DocMask },
    { path: '/portfolio/ar-jithin-cyril', name: 'ArchitectPortfolio', component: ArchitectPortfolio, meta: { standalone: true } },
    { path: '/:pathMatch(.*)*', redirect: '/' } // Redirect unknown paths to Home
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        }
        return { top: 0 }
    }
})

export default router
