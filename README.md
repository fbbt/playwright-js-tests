<<<<<<< HEAD
# Playwright Self-Study Practice Project

This repository contains Playwright tests created as part of my self-study practice.
The goal of this project is to build a solid foundation in UI test automation and to understand
when scenarios should be validated on UI level and when on HTTP level.

This project is actively maintained and will be extended regularly.
New scenarios and improvements will be added over time as part of ongoing hands-on practice
and deeper exploration of Playwright features.

The project focuses on reasoning behind test design, correct assertion strategies,
and practical use of Playwright rather than on the number of tests.

## 🧪 Technologies
- Playwright
- JavaScript
- Node.js

## 📁 Project Structure

tests/
- basics.spec.js  
  Fundamental Playwright tests covering navigation, locators,
  inputs, clicks, and basic UI assertions.

- advanced-scenarios.spec.js  
  More complex scenarios including authentication flows,
  negative cases, and HTTP-level validations (e.g. Basic Auth).

## ✅ Covered Scenarios
- UI test automation fundamentals
- Locator strategies
- Input handling and value assertions
- Positive and negative authentication scenarios
- HTTP Basic Authentication
- Server response validation using HTTP status codes (401)

## ▶️ How to Run Tests

1. Install dependencies:
    npm install

2. Run all tests:
    npx playwright test

3. Run tests in UI mode:
    npx playwright test --ui

## 📝 Notes
- Some negative authentication scenarios are validated on HTTP level
  due to lack of UI feedback.
- The project emphasizes clarity, correctness, and understanding
  of testing principles rather than quantity of tests.
=======
