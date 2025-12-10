
# 🧪 Saucedemo Cypress E2E Tests  
![Cypress](https://img.shields.io/badge/Tested%20With-Cypress-17202C?logo=cypress&logoColor=white)  
![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black)  
![Status](https://img.shields.io/badge/Project-Active-brightgreen)

End-to-end automated tests for **Swag Labs (Saucedemo)** using Cypress.  
This project includes three clean, beginner–friendly tests demonstrating login, adding items to the cart, and verifying product details.

---

## 📁 Project Structure

```
saucedemo-cypress-e2e/
│
├── cypress/
│   ├── e2e/
│   │   ├── addToCart.cy.js
│   │   ├── login.cy.js
│   │   └── productDetails.cy.js
│   │
│   ├── fixtures/
│   │   └── users.json
│   │
│   ├── support/
│       ├── commands.js
│       └── e2e.js
│
├── package.json
├── cypress.config.js
└── README.md
```

---

## 🚀 Features

### ✔️ **Login Test**
Validates successful login using valid credentials from `users.json`.

### ✔️ **Add to Cart Test**
Confirms that items can be added to the shopping cart and that the cart badge updates.

### ✔️ **Product Details Test**
Clicks an item on the inventory page and verifies product-specific text on the details page.

---

## 📦 Installation

```bash
npm install
```

---

## 📂 Fixtures Included

### `users.json`

```json
{
  "standardUser": {
    "username": "standard_user",
    "password": "secret_sauce"
  }
}
```

Load it in tests via:

```js
cy.fixture("users").then((users) => {
  cy.login(users.standardUser.username, users.standardUser.password);
});
```

---

## ▶️ How to Run Tests

### **Interactive Mode**

```bash
npx cypress open
```

### **Headless Mode**

```bash
npx cypress run
```

---

## 🧬 Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/saucedemo-cypress-e2e.git
cd saucedemo-cypress-e2e
npm install
```

---

## 📝 Notes

- No visual regression or API intercept tests are included.
- Fully ready for a QA Automation GitHub portfolio.
