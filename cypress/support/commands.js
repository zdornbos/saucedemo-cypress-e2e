/**
 * Logs in a user using provided credentials
 * @param {string} username
 * @param {string} password
 */

Cypress.Commands.add("login", (username, password) => {
    cy.visit("/");
    cy.get("#user-name").type(username);
    cy.get("#password").type(password);
    cy.get("#login-button").click();
    
});

/**
 * Adds a product to the cart by product name
 * @param {string} productName
 */
Cypress.Commands.add("addToCart", (productName) => {
    cy.contains(".inventory_item", productName)
    .find("button")
    .click();
});
