import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import RankingBoard from './components/RankingBoard.vue'
import RadarChart from './components/RadarChart.vue'
import FAQAccordion from './components/FAQAccordion.vue'
import PlanCalculator from './components/PlanCalculator.vue'
import FeaturedBrandBanner from './components/FeaturedBrandBanner.vue'
import BrandProfileView from './components/BrandProfileView.vue'
import BrandDirectoryView from './components/BrandDirectoryView.vue'
import BrandCompareView from './components/BrandCompareView.vue'
import PlanDirectoryView from './components/PlanDirectoryView.vue'
import CouponDirectoryView from './components/CouponDirectoryView.vue'
import AIToolsDirectory from './components/AIToolsDirectory.vue'
import ClientDirectoryView from './components/ClientDirectoryView.vue'
import GuidesDirectoryView from './components/GuidesDirectoryView.vue'
import TroubleshootingDirectoryView from './components/TroubleshootingDirectoryView.vue'
import QuestionHubView from './components/QuestionHubView.vue'
import OverseasIdHubView from './components/OverseasIdHubView.vue'

import './styles/tokens.css'
import './styles/base.css'
import './styles/markdown.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('RankingBoard', RankingBoard)
    app.component('RadarChart', RadarChart)
    app.component('FAQAccordion', FAQAccordion)
    app.component('PlanCalculator', PlanCalculator)
    app.component('FeaturedBrandBanner', FeaturedBrandBanner)
    app.component('BrandProfileView', BrandProfileView)
    app.component('BrandDirectoryView', BrandDirectoryView)
    app.component('BrandCompareView', BrandCompareView)
    app.component('PlanDirectoryView', PlanDirectoryView)
    app.component('CouponDirectoryView', CouponDirectoryView)
    app.component('AIToolsDirectory', AIToolsDirectory)
    app.component('ClientDirectoryView', ClientDirectoryView)
    app.component('GuidesDirectoryView', GuidesDirectoryView)
    app.component('TroubleshootingDirectoryView', TroubleshootingDirectoryView)
    app.component('QuestionHubView', QuestionHubView)
    app.component('OverseasIdHubView', OverseasIdHubView)
  }
} satisfies Theme
