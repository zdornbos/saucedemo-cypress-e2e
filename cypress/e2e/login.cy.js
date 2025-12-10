import { selectors } from "./helpers/sauceSelectors";

describe("Login Tests", () => {
    beforeEach(() => {
       cy.fixture("users").as("users");
    });

    it("Valid login", function() {
        cy.login(this.users.validUser.username, this.users.validUser.password);
        cy.url().should("include", "inventory.html");
    });

    it("Invalid login", function() {
        cy.login(this.users.invalidUser.username, this.users.invalidUser.password);
        cy.get("[data-test='error']").should("be.visible");
    });
});
