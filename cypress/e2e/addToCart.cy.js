import { selectors } from "./helpers/sauceSelectors";

/**
 * Add to Cart end-to-end flow
 * Validates that a logged-in user can add an item,
 * proceed through checkout, and complete a purchase.
 */

describe("Add to Cart Flow", () => {
    beforeEach(() => {
        // Log in once before each test using valid fixture data
        cy.fixture("users").then((users) => {
            cy.login(users.validUser.username, users.validUser.password);
        });
    });

    it("Adds an item and completes checkout", () => {
        cy.addToCart("Sauce Labs Backpack");

        // Cart badge should reflect added item
        cy.get(selectors.cartBadge).should("contain", "1");

        cy.get(selectors.cartLink).click();
        cy.contains("Checkout").click();

        // Enter required checkout information
        cy.get(selectors.firstName).type("John");
        cy.get(selectors.lastName).type("Doe");
        cy.get(selectors.postalCode).type("12345");
        cy.get(selectors.continueBtn).click();
        cy.get(selectors.finishBtn).click();

        // Confirm order completion
        cy.get(selectors.completeHeader).should("contain", "Thank you");
    });
});
