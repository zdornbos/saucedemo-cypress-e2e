import { selectors } from "./helpers/sauceSelectors";

describe("Product Details Page", () => {
    beforeEach(() => {
         cy.fixture("users").then((users) => {
            cy.login(users.validUser.username, users.validUser.password);
         });
    });

    it("Opens a product and verifies its details", () => {
        cy.get(".inventory_item_name").first().click();

        cy.get(".inventory_details_name").should('exist');
        cy.get(".inventory_details_desc").should('exist');
        cy.get(".inventory_details_price").should('exist');

        cy.get(".inventory_details_name").should("contain", "Sauce Labs Backpack");
        cy.get(".inventory_details_desc").should("contain", "carry.allTheThings()");
        cy.get(".inventory_details_price").should("contain", "$29.99");

    });    

});