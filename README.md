 # E-Commerce QA Project

End-to-end QA testing project for [SauceDemo](https://www.saucedemo.com) e-commerce application.

## Project Overview
This project demonstrates a complete QA testing approach covering manual testing, API testing, UI automation, security and performance testing.

## Test Coverage

| Area | Tools Used | Status |
|------|-----------|--------|
| Manual Testing | Google Sheets, Jira | Done |
| API Testing | Postman | Done |
| UI Automation | Playwright (JavaScript) | Done |
| Security Testing | OWASP ZAP | Done |
| Performance Testing | k6 | Done |

## Project Structure

- manual-testing/ - 30 test cases and 8 Jira bug reports
- api-testing/ - Postman collection with 5 requests
- automation/ - Playwright tests for login, cart and checkout
- security/ - OWASP ZAP scan report
- performance/ - k6 load test script and results

## Manual Testing
Wrote 30 test cases covering Login, Inventory, Cart, Checkout and Navigation. Tested 4 user types and logged 8 bugs in Jira with severity, priority and steps to reproduce.

## API Testing
Tested JSONPlaceholder REST API covering GET, POST, PUT and DELETE requests with status code and response assertions.

## Automation Testing
Automated 9 test cases using Playwright covering login, cart and checkout flows. All 9 tests passing.

## Security Testing
Ran OWASP ZAP scan on SauceDemo. Found 11 alerts including missing CSP headers, clickjacking vulnerability and CORS misconfiguration.

## Performance Testing
Load tested with 10 virtual users for 30 seconds. 100% checks passed, average response time 110ms, 0% failed requests.

## Tools Used
Playwright, Postman, OWASP ZAP, k6, Jira, Google Sheets, Git, GitHub