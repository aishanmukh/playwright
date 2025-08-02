// @ts-check
const { devices } = require('@playwright/test');
const { trace } = require('console');

const config = {
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 50 * 1000,
  },
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false, // Run tests in headless mode
    screenshot: 'on', // Take a screenshot on failure
    video: 'on', // Record video on failure
    trace: 'retain-on-failure', // Capture trace on the first retry

  },
};

module.exports = config;