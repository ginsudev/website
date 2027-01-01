import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'noahlittle-net',
    compatibilityDate: '2027-01-01',
    domains: ['noahlittle.net', 'www.noahlittle.net'],
    assets: {
      notFoundHandling: 'single-page-application'
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true
      }
    }
  }
})
