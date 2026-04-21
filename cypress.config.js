const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
    defaultCommandTimeout: 8000,
    setupNodeEvents(on, config) {},
  },
})