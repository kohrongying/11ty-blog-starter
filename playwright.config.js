module.exports = {
  testDir: './tests',
  webServer: {
    command: 'npm run build && npx @11ty/eleventy --serve --port=8080',
    url: 'http://localhost:8080',
  },
  use: { baseURL: 'http://localhost:8080' },
  reporter: [['list'], ['html', { open: 'never' }]],
};