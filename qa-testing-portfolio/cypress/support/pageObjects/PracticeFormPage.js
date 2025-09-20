class PracticeFormPage {
    // Navigation
    visit() {
        cy.visit('/');
        cy.get('.card-body h5').contains('Forms').should('be.visible').click();
        cy.get('li#item-0 span.text').contains('Practice Form').click();
        return this;
    }

    // Form Fill Methods
    fillFirstName(name) {
        cy.get('#firstName').type(name);
        return this;
    }

    fillLastName(name) {
        cy.get('#lastName').type(name);
        return this;
    }

    fillEmail(email) {
        cy.get('#userEmail').type(email);
        return this;
    }

    selectGender(genderValue) {
        cy.get(`#gender-radio-${genderValue}`).check({ force: true });
        return this;
    }

    fillUserNumber(number) {
        cy.get('#userNumber').type(number);
        return this;
    }

    fillDateOfBirth(year, month, day) {
        cy.get('#dateOfBirthInput').click();
        cy.get('.react-datepicker__month-select').select(month);
        cy.get('.react-datepicker__year-select').select(year);
        cy.get(`.react-datepicker__day--0${day}`).click();
        return this;
    }

    fillSubjects(subject) {
        cy.get('#subjectsInput').type(`${subject}{enter}`);
        return this;
    }

    selectHobbies(hobbyValue) {
        cy.get(`#hobbies-checkbox-${hobbyValue}`).check({ force: true });
        return this;
    }

    uploadPicture(fileName, fileContent) {
        cy.task('createTmpFile', { name: fileName, contents: fileContent }).then((filePath) => {
            cy.get('#uploadPicture').selectFile(filePath);
        });
        return this;
    }

    fillCurrentAddress(address) {
        cy.get('#currentAddress').type(address);
        return this;
    }

    selectState(state) {
        cy.get('#state').click().get('#react-select-3-option-0').contains(state).click();
        return this;
    }

    selectCity(city) {
        cy.get('#city').click().get('#react-select-4-option-0').contains(city).click();
        return this;
    }

    submit() {
        cy.get('#submit').click({ force: true });
        return this;
    }

    // Verification Methods
    verifyModalAppears() {
        cy.get('.modal-content').should('be.visible');
        return this;
    }

    closeModal() {
        cy.get('#closeLargeModal').click({ force: true });
        cy.get('.modal-content').should('not.exist');
        return this;
    }
}

export default PracticeFormPage;
