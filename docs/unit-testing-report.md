# E-Commerce Utility Library — Unit Testing Report

**Date:** 13 December 2026
**GitHub Repository:** https://github.com/Shafinmaz99/ecommerce-utility-library-testing

## 1. Introduction

The purpose of this assignment was to implement unit tests for selected functions in an existing JavaScript utility library. I used Vitest to test different functions, identify defects, and verify corrections. I also used GitHub Actions for automated testing and Coveralls for code coverage reporting.

The testing focused on selected parts of the library rather than the entire project.

## 2. Testing Environment

The following tools were used:

- Visual Studio Code for writing and editing code.
- Node.js and npm for managing the project.
- Vitest for running unit tests.
- Git and GitHub for version control and issue tracking.
- GitHub Actions for continuous integration.
- Coveralls for code coverage reporting.

## 3. Unit Test Implementation

I created three test files:

1. `basicMathUtils.test.js` — 3 tests.
2. `orderCalculations.test.js` — 9 tests.
3. `inventoryAndCustomer.test.js` — 18 tests.

These tests covered selected mathematical operations, order calculations, inventory-related functions, sorting, and customer email validation.

The tests included normal inputs, negative numbers, empty inputs, and other relevant cases.

I executed the tests using:

`npm test`

## 4. Test Results

After identifying and correcting several problems, I ran the tests again.

| Result | Number |
|---|---:|
| Total tests | 30 |
| Passed | 30 |
| Failed | 0 |
| Test files passed | 3 |

All 30 implemented unit tests passed successfully in the final local test run.

## 5. Bugs Identified and Fixed

During testing, I identified and reported six defects using the GitHub issue tracker.

| Issue | Function | Problem |
|---|---|---|
| #1 | add() | Subtracted instead of adding numbers |
| #2 | sum() | Failed with an empty array |
| #3 | filter() | Did not correctly apply the filtering callback |
| #4 | groupBy() | Overwrote items with the same category |
| #5 | isEmail() | Reversed the email validation condition |
| #6 | sortAscending() | Sorted numbers as strings instead of numerically |
| #7 | partition() | Incorrectly places failed items in the pass array |

I identified seven defects during testing and source code inspection. Six defects were corrected, verified through unit testing, and pushed to GitHub. Their corresponding issues were closed. The seventh defect in the partition() function was reported as Issue #7 and remains open because it has not yet been fixed or tested.

## 6. GitHub Actions

I implemented a GitHub Actions workflow in `.github/workflows/ci.yml`.

The workflow automatically installs the required dependencies, runs the unit tests, generates code coverage information, and uploads the coverage report to Coveralls.

The latest verified GitHub Actions workflow completed successfully.

## 7. Code Coverage

I generated the coverage report using:

`npm run coverage`

The final coverage results were:

| Coverage Type | Percentage |
|---|---:|
| Statements | 6.99% |
| Branches | 10.00% |
| Functions | 6.12% |
| Lines | 6.53% |

Coveralls displayed approximately 7% overall coverage.

This percentage is relatively low because the tests focused on selected functions rather than the entire utility library.

The test pass rate and code coverage measure different things. Although all 30 implemented tests passed, many functions in the library were not covered.

## 8. Limitations

The testing was limited to the selected functions. Therefore, the successful test results do not guarantee that the entire library is free from defects.

Some functionality would benefit from additional tests, especially edge cases and more complex validation scenarios. For example, the tested email validation checks for the `@` symbol but does not provide complete email format validation.

Further testing would be useful to improve confidence in the remaining functions.

## 9. Conclusion

This assignment helped me understand practical unit testing, debugging, version control, continuous integration, and code coverage reporting.

I implemented 30 unit tests, identified and corrected six defects, and documented the issues on GitHub.
An additional defect was identified in partition() and reported as Issue #7 for future correction.

I also configured an automated testing workflow with GitHub Actions and integrated Coveralls for reporting code coverage.

The final results confirmed that all 30 implemented tests passed successfully. However, the low overall coverage shows that additional testing would be needed for more comprehensive library validation.

## 10. Project Links

**GitHub Repository:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing

**GitHub Actions:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/actions

**GitHub Issues:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/issues

**Coveralls Report:**
https://coveralls.io/github/Shafinmaz99/ecommerce-utility-library-testing