import Layout from './Layout.vue'
import PortalPage from './PortalPage.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('PortalPage', PortalPage)
  }
}
