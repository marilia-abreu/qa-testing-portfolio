// This event listener will prevent uncaught exceptions from third-party scripts
// from failing the test.

Cypress.on('uncaught:exception', (err, runnable) => {
    // We are returning false here to prevent Cypress from
    // failing the test on errors unrelated to our application.
    return false;
});

// This will run before each test, setting up the intercepts correctly.
beforeEach(() => {
    // Block requests to ad/tracking services to keep the command log clean.
    const adPatterns = ['**pagead2.googlesyndication.com/**', '**googleads.g.doubleclick.net/**', '**.rubiconproject.com/**', '**id5-sync.com/**'];
    adPatterns.forEach(pattern => {
        cy.intercept({ url: pattern }, { statusCode: 204, body: '' }).as('adRequest');
    });
});
