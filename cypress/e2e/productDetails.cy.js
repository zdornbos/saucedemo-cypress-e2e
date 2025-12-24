import { selectors } from "./helpers/sauceSelectors";

/**
 * Product Details Page validation
 * Ensures product name, description, and price are displayed correctly
 * after navigation from the inventory page.
 */

describe("Product Details Page", () => {
    beforeEach(() => {
         cy.fixture("users").then((users) => {
            cy.login(users.validUser.username, users.validUser.password);
         });
    });

    it("Opens a product and verifies its details", () => {
        // Navigate to first product details page
        cy.get(".inventory_item_name").first().click();

        // Verfiy product details delements exist
        cy.get(".inventory_details_name").should('exist');
        cy.get(".inventory_details_desc").should('exist');
        cy.get(".inventory_details_price").should('exist');

        //  Validate expected product content
        cy.get(".inventory_details_name").should("contain", "Sauce Labs Backpack");
        cy.get(".inventory_details_desc").should("contain", "carry.allTheThings()");
        cy.get(".inventory_details_price").should("contain", "$29.99");

    });    

});