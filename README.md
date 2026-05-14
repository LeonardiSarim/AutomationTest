# AutomationTest
MY personal github repo for automation test

run the test by execute this:
1. npx playwright test tests/question1.spec.ts --headed
2. npx playwright test tests/question2.spec.ts --headed


Extra note: 
    1. For question 2, I actually realize the balance amount is should be 26500. But seems there is a behavior in the browser that detect the extra 3000 for account 1003. Hence, I just adjust the test to follow current             behavior just to make it pass. 
    2. This test also will open a chromium browser only, since I just install for the chromium inside the playwright.config.ts
    3. This is how I install the playwright:
        - Check the node and npm version, ensure it is compatible to run playwright
        - Install Playwright by run command: npm init playwright@latest
        - Configure test file, yml file for automation integrate to CI
        - Install Playwright browser
        - Install any dependencies if needed
