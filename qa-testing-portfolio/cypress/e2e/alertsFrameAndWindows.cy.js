import BrowserWindowsPage from '../support/pageObjects/BrowserWindowsPage';

describe('Alerts, Frame and Windows Tests', () => {
    it('Validate a new tab is opened', () => {
        const originalPageUrl = 'https://demoqa.com/browser-windows';
        const browserWindowsPage = new BrowserWindowsPage();
        
        browserWindowsPage.visit()
            .stubNewTab();
            
        browserWindowsPage.clickNewTabButton();
        
        browserWindowsPage.assertNewTabOpened()
            .verifyNewTabPage()
            .goBack();
        cy.url().should('eq', originalPageUrl);
    });
});
