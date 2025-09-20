const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
const tmp = require("tmp");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com/',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
        on("task", {
          createTmpFile: (data) => {    
            const tmpFile = tmp.fileSync({ postfix: path.extname(data.name) });
            fs.writeFileSync(tmpFile.name, data.contents);
            return tmpFile.name;
          },
        });
      },
  },
});
