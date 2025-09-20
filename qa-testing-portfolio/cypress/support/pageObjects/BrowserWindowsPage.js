class BrowserWindowsPage {
    // Selectors
    get newTabButton() {
        return cy.get('#tabButton');
    }

    get samplePageHeading() {
        return cy.get('#sampleHeading');
    }

    // Actions
    visit() {
        cy.visit('/');
        cy.get('.card-body h5').contains('Alerts, Frame & Windows').click();
        cy.get('li#item-0 span.text').contains('Browser Windows').click({ force: true });
        return this;
    }

    stubNewTab() {
        cy.window().then((win) => {
            cy.stub(win, 'open').as('windowOpen');
        });
        return this;
    }

    clickNewTabButton() {
        this.newTabButton.click();
        return this;
    }

    assertNewTabOpened() {
        cy.get('@windowOpen').should('be.calledWith', '/sample');
        return this;
    }

    verifyNewTabPage() {
        cy.visit('/sample');
        cy.url().should('include', '/sample');
        this.samplePageHeading.should('have.text', 'This is a sample page');
        return this;
    }

    goBack() {
        cy.go('back');
        return this;
    }
}

export default BrowserWindowsPage;
