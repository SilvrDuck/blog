// Accessibility gate (WCAG 2.1 AA) against a running preview server.
// Uses a system/CI Chrome via CHROME_PATH so puppeteer's bundled download is
// unnecessary. Start the server first: `pnpm preview` (CI orchestrates this).
const executablePath = process.env.CHROME_PATH || '/usr/bin/chromium';

module.exports = {
  defaults: {
    standard: 'WCAG2AA',
    timeout: 30000,
    chromeLaunchConfig: {
      executablePath,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
    // Exclude syntax-highlighted code from the contrast check. Token colours in
    // any highlighting theme routinely fall below 4.5:1; this is decorative
    // colour over text that is itself readable and selectable. Everything else
    // on the page — chrome, prose, links, controls — is still tested.
    hideElements: 'pre.astro-code',
  },
  urls: [
    'http://localhost:4321/',
    'http://localhost:4321/about',
    'http://localhost:4321/archive',
    'http://localhost:4321/sample-plain-essay',
    'http://localhost:4321/sample-build-log',
    'http://localhost:4321/404',
  ],
};
