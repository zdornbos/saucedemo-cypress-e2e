import { selectors } from "./helpers/sauceSelectors";

/**
 * Login test suite
 * Covers successful and unsuccessful authentication scenarios
 * using fixture-bases test data and a reusable custom command.
 */

describe("Login Tests", () => {
    beforeEach(() => {
       // Load user credentials from fixture for data-driven testing
        cy.fixture("users").as("users");
    });

    it("Valid login", function() {
        cy.login(this.users.validUser.username, this.users.validUser.password);
        // Verfiy successful login redirects to inventory page
        cy.url().should("include", "inventory.html");
    });

    it("Invalid login", function() {
        cy.login(this.users.invalidUser.username, this.users.invalidUser.password);
        // Verify error message appears for invalid credentials
        cy.get("[data-test='error']").should("be.visible");
    });
});
