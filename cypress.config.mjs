import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Disable certain browser security features for test stability
    chromeWebSecurity: false,
    // Prevent third-party popups from interfering with tests
    experimentalModifyObstructiveThirdPartyCode: true,
    browser: "chrome",
    baseUrl: "https://www.saucedemo.com/",
    viewportWidth:1280,
    viewportHeight: 800,

    setupNodeEvents(on, config) {
      on("before:browser:launch", (browser = {}, launchOptions) => {
        // Launch Chrome in incognito and disable password manger prompts
        if (browser.family === "chromium" && browser.name === "chrome") {
          launchOptions.args.push("--incognito");
          launchOptions.args.push("--disable-features=Autofill");
          
          launchOptions.preferences = {
            ...launchOptions.preferences,
            profile: {
              ...launchOptions.preferences?.profile,
              password_manager_enabled: false,
              password_manager: { enabled: false }
            },
            credentials_enable_service: false
          };

        }
        return launchOptions;
      });
      
      return config;
    },
    env: {
    // Suppress browser password prompts during test execution  
    CYPRESS_SUPPRESS_BROWSER_PASSWORD_PROMPTS: true,
  }
  }
});
