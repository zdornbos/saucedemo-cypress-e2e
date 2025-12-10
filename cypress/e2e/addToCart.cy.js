import { selectors } from "./helpers/sauceSelectors";

describe("Add to Cart Flow", () => {
    beforeEach(() => {
        cy.fixture("users").then((users) => {
            cy.login(users.validUser.username, users.validUser.password);
        });
    });

    it("Adds an item and completes checkout", () => {
        cy.addToCart("Sauce Labs Backpack");
        cy.get(selectors.cartBadge).should("contain", "1");

        cy.get(selectors.cartLink).click();
        cy.contains("Checkout").click();

        cy.get(selectors.firstName).type("John");
        cy.get(selectors.lastName).type("Doe");
        cy.get(selectors.postalCode).type("12345");
        cy.get(selectors.continueBtn).click();
        cy.get(selectors.finishBtn).click();

        cy.get(selectors.completeHeader).should("contain", "Thank you");
    });
});
