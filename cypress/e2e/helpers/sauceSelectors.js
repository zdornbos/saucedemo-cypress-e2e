/**
 * Centralized UI selectors for Sauce Demo
 * Improves maintainability and reduces duplication across tests.
 */

export const selectors = {
    // Inventory / Product listing
    inventoryItem: ".inventory_item",
    itemName: ".inventory_item_name",
    sortDropdown: "[data-test='product_sort_container']",
    // Cart
    cartBadge: ".shopping_cart_badge",
    cartLink: ".shopping_cart_link",
    // Checkout
    checkoutButton: "[data-test='checkout']",
    firstName: "[data-test='firstName']",
    lastName: "[data-test='lastName']",
    postalCode: "[data-test='postalCode']",
    continueBtn: "[data-test='continue']",
    finishBtn: "[data-test='finish']",
    // Confirmation
    completeHeader: ".complete-header"
};
