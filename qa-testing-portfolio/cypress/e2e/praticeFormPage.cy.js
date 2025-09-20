import { faker } from '@faker-js/faker';
import PracticeFormPage from '../support/pageObjects/PracticeFormPage';

describe('Practice Form Tests', () => {
    it('Validate practice form submission', () => {
        const practiceFormPage = new PracticeFormPage();
        
        // Generate random data using faker inside the test
        const randomFirstName = faker.person.fullName();
        const randomLastName = faker.person.lastName();
        const randomEmail = faker.internet.email();
        const randomUserNumber = faker.phone.number('##########');

        // Fill out the form with random values
        practiceFormPage.visit()
            .fillFirstName(randomFirstName)
            .fillLastName(randomLastName)
            .fillEmail(randomEmail)
            .selectGender('1')
            .fillUserNumber(randomUserNumber)
            .fillDateOfBirth('1998', 'May', '15')
            .fillSubjects('Maths')
            .selectHobbies('1')
            .uploadPicture('example.txt', 'This is a temporary file.')
            .fillCurrentAddress('123 Main St, Anytown, USA')
            .selectState('NCR')
            .selectCity('Delhi');
            
        practiceFormPage.submit();

        // Verify that the popup appears
        practiceFormPage.verifyModalAppears()
            .closeModal();
      });

    })
