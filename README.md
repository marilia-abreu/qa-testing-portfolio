# QA Testing Portfolio

This repository serves as a portfolio of my Quality Assurance skills, containing two distinct testing projects:

1.  **API Test Suite** for the `Book Store API` using Postman.
2.  **E2E UI Test Suite** for the `DemoQA` website's interactive elements (like forms and alerts) using Cypress.

---

## Project 1: Book Store API Test Suite (Postman)

This project focuses on testing the backend API for a book store application. The test flow covers:
- Creating a user
- Generating an access token
- Authorizing the user
- Listing available books
- Adding books to the user's collection
- Verifying user details and their collection

### Prerequisites:
*   Postman Desktop App (or Postman CLI/Newman for CI/CD).

### Setup Instructions:
1.  **Clone the repository:**
    `git clone https://github.com/marilia-abreu/qa-testing-portfolio.git`
2.  **Open Postman.**
3.  **Import the collection:**
    - Go to `File > Import` and select `postman/Book Store API.postman_collection.json`.
4.  **Set up the environment:**
    - In the `postman/` directory, make a copy of `Test Environment.postman_environment.json.template`.
    - Rename the copy to `Test Environment.postman_environment.json`.
    - In Postman, go to `File > Import` and select the new `Test Environment.postman_environment.json` file.

### How to Run API Tests:
1.  In Postman, select the `Test Environment` from the environment dropdown in the top-right corner.
2.  Run the entire collection using the Postman Collection Runner. The pre-request scripts will handle generating dynamic data.

---

## Project 2: DemoQA Website E2E Test Suite (Cypress)

This project tests various interactive UI components on the DemoQA website, such as alerts, forms, and other user-facing elements.

### Prerequisites:
*   Node.js (LTS version recommended)
*   npm or Yarn

### Setup Instructions:
1.  Navigate to the project root directory in your terminal.
2.  **Install dependencies:**
    `npm install`

### How to Run E2E Tests:
*   **To open the Cypress Test Runner (Interactive Mode):**
    `npx cypress open`
    This opens the Cypress UI, where you can select and run individual test files.
*   **To run all tests headlessly in the terminal:**
    `npx cypress run`

---

### Technologies Used:
*   **API Testing:** Postman
*   **E2E Testing:** Cypress, Node.js
*   **Scripting:** JavaScript

----
----
