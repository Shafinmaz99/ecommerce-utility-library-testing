# E-Commerce Utility Library — Unit Testing Report

**Date:** 16 December 2026
**GitHub Repository:** https://github.com/Shafinmaz99/ecommerce-utility-library-testing

## 1. Introduction

The purpose of this assignment was to implement unit tests for selected functions in an existing JavaScript utility library. The main objectives were to understand unit testing, identify defects, correct the problems, and check whether the selected functions work as expected.

I used Vitest for testing, Visual Studio Code for development, Git and GitHub for version control, GitHub Issues for documenting defects, GitHub Actions for continuous integration, and Coveralls for code coverage reporting.

The assignment focused on testing the most important functions rather than the entire library. I selected ten functions based on the requirements of a proposed e-commerce application and tested them using different input values and scenarios.

The work included application requirements analysis, MoSCoW prioritisation, unit test implementation, defect identification, bug fixing, automated testing, and coverage analysis.

### 1.1 Selected Application and Requirements

For this assignment, I considered an **E-Commerce Inventory and Order Management System** as the application that would use the utility library.

This is a proposed application scenario used to identify testing priorities. The assignment did not require developing the complete e-commerce application.

The application would allow a business to manage products, check stock availability, organise product categories, calculate order totals, and validate customer information.

The main functional requirements are:

1. Calculate product prices and order totals correctly.
2. Add and subtract numerical values for order calculations and discounts.
3. Multiply product prices by quantities.
4. Round calculated prices to the required decimal places.
5. Calculate the total value of items in an order.
6. Filter available products based on their stock quantities.
7. Group products according to their categories.
8. Sort product prices in ascending numerical order.
9. Validate integer values used for stock quantities.
10. Validate customer email addresses.

Errors in these functions could affect order amounts, stock availability, product information, and customer communication. Therefore, I considered them important for testing.

### 1.2 MoSCoW Prioritisation

I used the MoSCoW method to prioritise the library's source files according to their relevance to the proposed application.

The four priority categories were:

- **Must Have:** Essential functionality required for the selected application workflow.
- **Should Have:** Important functionality that supports the application but is not essential for the initial testing scope.
- **Could Have:** Additional functionality that may be useful for future improvements.
- **Won't Have:** Functionality that is outside the current application requirements.

The library contains 47 JavaScript source files.

| Priority | Number of Files | Description |
|---|---:|---|
| Must Have | 7 | Essential operations for pricing, inventory, product grouping, and customer validation |
| Should Have | 19 | Important supporting functions for product searching, stock management, and order processing |
| Could Have | 17 | Additional functionality for future application development |
| Won't Have | 4 | Functionality outside the selected application scope |
| **Total** | **47** | |

The prioritisation was based on the expected requirements of the proposed application. It does not mean that every function in a Must Have file was tested.

### 1.3 Detailed MoSCoW Classification

The following table shows the classification of all 47 source files. The Tested column indicates whether the file contains at least one of the ten selected functions included in the unit tests.

| Source File | Priority | Reason | Tested |
|---|---|---|---|
| math/basicMathUtils.js | Must | Basic price, quantity, and discount calculations | Yes |
| math/roundingUtils.js | Must | Rounding prices to the required decimal places | Yes |
| math/statisticsUtils.js | Must | Calculating order totals | Yes |
| collections/groupCollectionUtils.js | Must | Filtering products and grouping categories | Yes |
| arrays/sortArrayUtils.js | Must | Sorting product prices numerically | Yes |
| validation/numberValidationUtils.js | Must | Checking integer stock quantities | Yes |
| validation/emailValidationUtils.js | Must | Validating customer email addresses | Yes |
| arrays/basicArrayUtils.js | Should | Basic inventory list operations | No |
| arrays/filterArrayUtils.js | Should | Additional product filtering operations | No |
| arrays/searchArrayUtils.js | Should | Searching the product catalogue | No |
| collections/mapCollectionUtils.js | Should | Mapping product records | No |
| conversion/numberConversionUtils.js | Should | Converting numeric input | No |
| dates/addDateUtils.js | Should | Calculating delivery and return dates | No |
| dates/basicDateUtils.js | Should | Working with order dates | No |
| dates/compareDateUtils.js | Should | Comparing delivery and order dates | No |
| logic/comparisonUtils.js | Should | Comparing values in business rules | No |
| logic/guardUtils.js | Should | Applying protective input checks | No |
| logic/rangeUtils.js | Should | Checking stock and price boundaries | No |
| math/numberUtils.js | Should | Additional numerical operations | No |
| misc/idUtils.js | Should | Managing product and order identifiers | No |
| objects/basicObjectUtils.js | Should | Managing product record objects | No |
| objects/mergeObjectUtils.js | Should | Combining product information | No |
| strings/searchUtils.js | Should | Searching product names and descriptions | No |
| strings/trimUtils.js | Should | Cleaning customer and product input | No |
| validation/passwordValidationUtils.js | Should | Supporting customer account validation | No |
| validation/stringValidationUtils.js | Should | Validating text inputs | No |
| arrays/transformArrayUtils.js | Could | Additional transformations of product lists | No |
| collections/arrayCollectionUtils.js | Could | Advanced collection operations | No |
| collections/frequencyCollectionUtils.js | Could | Analysing category frequencies | No |
| collections/setCollectionUtils.js | Could | Managing unique collection values | No |
| conversion/stringConversionUtils.js | Could | Converting values into display text | No |
| conversion/timeConversionUtils.js | Could | Optional time conversions | No |
| dates/formatDateUtils.js | Could | Formatting dates for display | No |
| logic/booleanUtils.js | Could | Additional Boolean operations | No |
| misc/fileUtils.js | Could | Supporting file-related operations | No |
| misc/formatUtils.js | Could | Additional output formatting | No |
| misc/urlUtils.js | Could | Supporting links and URL operations | No |
| objects/compareObjectUtils.js | Could | Comparing product record objects | No |
| objects/pathObjectUtils.js | Could | Accessing nested object properties | No |
| objects/transformObjectUtils.js | Could | Advanced object transformations | No |
| strings/caseUtils.js | Could | Formatting text capitalization | No |
| strings/formatUtils.js | Could | Additional string presentation | No |
| strings/splitUtils.js | Could | Splitting text fields | No |
| conversion/temperatureUtils.js | Won't | Temperature conversion is outside the application scope | No |
| logic/truthTableUtils.js | Won't | Truth-table operations are not needed for the selected workflow | No |
| math/advancedMathUtils.js | Won't | Advanced mathematical calculations are not required | No |
| misc/colorUtils.js | Won't | Colour-related utilities are outside the current testing scope | No |

### 1.4 Selection of Ten Critical Functions

I selected ten functions from seven source files for unit testing.

| No. | Function | Source File | Application Purpose |
|---|---|---|---|
| 1 | add() | basicMathUtils.js | Adding numerical values for calculations |
| 2 | subtract() | basicMathUtils.js | Calculating discounts and differences |
| 3 | multiply() | basicMathUtils.js | Calculating product price multiplied by quantity |
| 4 | roundTo() | roundingUtils.js | Rounding monetary values |
| 5 | sum() | statisticsUtils.js | Calculating total order values |
| 6 | filter() | groupCollectionUtils.js | Selecting products based on availability |
| 7 | groupBy() | groupCollectionUtils.js | Grouping products by category |
| 8 | sortAscending() | sortArrayUtils.js | Sorting prices from lowest to highest |
| 9 | isInteger() | numberValidationUtils.js | Checking whether quantities are integers |
| 10 | isEmail() | emailValidationUtils.js | Validating customer email addresses |

These functions are important because incorrect results could affect the main operations of an e-commerce application.

For example, a calculation error could produce an incorrect order total, while an incorrect filtering function could display unavailable products. Similarly, an incorrect email validation function could accept incomplete customer contact information.

The testing scope was limited to these ten functions. Other functions may also be useful, but they were not included in this assignment's automated tests.

## 2. Testing Environment

I used the following tools and technologies to complete the assignment.

| Tool | Purpose |
|---|---|
| Visual Studio Code | Writing, editing, and reviewing source code and tests |
| JavaScript | Programming language used by the utility library |
| Node.js | Running the JavaScript project |
| npm | Installing dependencies and executing project scripts |
| Vitest | Writing and running automated unit tests |
| Git | Tracking source code changes |
| GitHub | Hosting the repository and managing issues |
| GitHub Actions | Automating testing through a CI workflow |
| Coveralls | Reporting code coverage |

I worked with the provided JavaScript utility library and created a dedicated `tests` folder for the unit test files.

I used the existing project structure so that tests could import the required functions directly from their source files.

### 2.1 Project Structure

The main project components included:

```text
ecommerce-utility-library-testing/
|
|-- src/
|   |-- arrays/
|   |-- collections/
|   |-- conversion/
|   |-- dates/
|   |-- logic/
|   |-- math/
|   |-- misc/
|   |-- objects/
|   |-- strings/
|   |-- validation/
|
|-- tests/
|   |-- basicMathUtils.test.js
|   |-- orderCalculations.test.js
|   |-- inventoryAndCustomer.test.js
|
|-- docs/
|   |-- unit-testing-report.md
|
|-- .github/
|   |-- workflows/
|       |-- ci.yml
|
|-- package.json
|-- vitest.config.js
```

This structure separates the original utility functions, automated tests, documentation, and continuous integration configuration.

**Screenshot placeholder — Figure 1: Project structure in Visual Studio Code.**

## 3. Unit Testing Methodology and Implementation

I used Vitest to write automated unit tests for the ten selected functions.

Each test checks whether a function returns the expected result for a specific input or situation.

I started with basic examples and later added more test cases to examine decimals, negative numbers, empty arrays, boundary values, and other relevant scenarios.

The tests were written using `describe()`, `it()`, and `expect()`.

I used `toBe()` for exact values, `toEqual()` for arrays and objects, and `toBeCloseTo()` when testing floating-point calculations.

### 3.1 Unit Test Files

I created three test files:

| Test File | Number of Tests |
|---|---:|
| basicMathUtils.test.js | 5 |
| orderCalculations.test.js | 15 |
| inventoryAndCustomer.test.js | 30 |
| **Total** | **50** |

The test files cover mathematical calculations, order processing, inventory operations, sorting, and customer validation.

### 3.2 Function-Wise Test Distribution

| Function | Number of Tests | Tested Scenarios |
|---|---:|---|
| add() | 5 | Positive numbers, zero, negative numbers, mixed signs, decimals |
| subtract() | 5 | Discounts, zero, negative results, negative inputs, decimals |
| multiply() | 5 | Price and quantity, zero, decimals, negative values, small decimals |
| roundTo() | 5 | Two decimal places, rounding down, whole numbers, three decimal places, rounding to an integer |
| sum() | 5 | Multiple items, empty arrays, decimal values, single items, discounts |
| filter() | 5 | Available products, empty lists, zero stock, different conditions, input preservation |
| groupBy() | 5 | Product categories, empty lists, single products, item ordering, input preservation |
| sortAscending() | 5 | Numerical sorting, negative values, input preservation, duplicate values, empty arrays |
| isInteger() | 5 | Whole numbers, decimals, strings, zero, negative integers |
| isEmail() | 5 | Valid emails, missing @, empty strings, subdomains, missing domains |
| **Total** | **50** | |

### 3.3 Test Design

I considered several testing scenarios.

**Normal input testing:** I checked whether functions return correct results for ordinary inputs. For example, adding two positive numbers or sorting a list of product prices.

**Boundary and zero-value testing:** I checked how functions behave with zero quantities, empty arrays, and rounding to zero decimal places.

**Negative-number testing:** I tested arithmetic functions with negative values and checked whether the integer validation function recognises negative whole numbers.

**Decimal-number testing:** I tested calculations with decimal values. I used `toBeCloseTo()` where floating-point precision could affect exact comparisons.

**Empty-input testing:** I checked how `sum()`, `filter()`, `groupBy()`, and `sortAscending()` behave with empty arrays.

**Input preservation testing:** I checked that selected collection and sorting operations do not unexpectedly modify the original input arrays.

**Validation testing:** I tested valid and invalid email addresses and different numeric inputs.

These scenarios helped me evaluate the selected functions beyond their simplest use cases.

### 3.4 Example Unit Tests

The following examples show the testing approach.

**Example 1 — Testing addition**

```javascript
it('should add two positive numbers', () => {
  expect(add(5, 3)).toBe(8);
});
```

**Example 2 — Testing an empty order**

```javascript
it('handles an empty order', () => {
  expect(sum([])).toBe(0);
});
```

**Example 3 — Testing numerical sorting**

```javascript
it('sorts prices from low to high', () => {
  expect(sortAscending([100, 9, 20]))
    .toEqual([9, 20, 100]);
});
```

**Example 4 — Testing invalid email input**

```javascript
it('rejects an email without a domain', () => {
  expect(isEmail('customer@')).toBe(false);
});
```

The tests helped identify errors and verify whether the corrected implementations behaved as expected.

### 3.5 Running the Tests

I ran the test suite using:

```powershell
npm test
```

I also ran specific tests when investigating individual failures.

After implementing the additional test cases and correcting the identified email validation problem, I ran the complete test suite again.

**Screenshot placeholder — Figure 2: Example unit test code in Visual Studio Code.**

**Screenshot placeholder — Figure 3: Vitest execution showing all 50 tests passed.**

## 4. Unit Test Results

The test suite contains 50 automated unit tests across three files.

After correcting the identified problems, the final test execution produced the following results.

| Result | Number |
|---|---:|
| Total tests | 50 |
| Passed | 50 |
| Failed | 0 |
| Test files passed | 3 |
| Test files failed | 0 |

All 50 implemented tests passed successfully.

The results were:

- `basicMathUtils.test.js`: 5 tests passed.
- `orderCalculations.test.js`: 15 tests passed.
- `inventoryAndCustomer.test.js`: 30 tests passed.

The additional tests increased the number of test cases from 30 to 50.

The successful results show that the ten selected functions behaved as expected for the implemented test scenarios.

However, passing tests do not guarantee that the functions will work correctly for every possible input. The quality of the results also depends on the selected test cases.

**Screenshot placeholder — Figure 4: Final test results showing 50 passing tests and three passing test files.**

## 5. Defects Identified, Reported, and Corrected

An important part of the assignment was identifying defects in the provided utility library.

During testing, I found several functions that did not behave as expected. I used GitHub Issues to document the original defects and kept track of their correction status.

### 5.1 GitHub Issue Summary

| Issue | Function | Identified Problem | Status |
|---|---|---|---|
| #1 | add() | Subtracted values instead of adding them | Closed |
| #2 | sum() | Failed when processing an empty array | Closed |
| #3 | filter() | Did not correctly apply the filtering callback | Closed |
| #4 | groupBy() | Overwrote items that belonged to the same category | Closed |
| #5 | isEmail() | Used an incorrect email validation condition | Closed |
| #6 | sortAscending() | Did not sort numeric values correctly | Closed |
| #7 | partition() | Incorrectly placed failed items in the pass array | Open |

Six originally reported defects were corrected and their corresponding GitHub Issues were closed.

Issue #7 was identified through source code inspection. It remains open because the `partition()` function was not corrected or included in the selected unit tests.

The open issue should be considered when evaluating the library's overall reliability.

### 5.2 Examples of Corrected Defects

**Issue #1 — add()**

The `add()` function originally returned an incorrect result because it performed subtraction instead of addition.

I corrected the behaviour and verified the result using automated tests.

**Issue #2 — sum()**

The `sum()` function failed when it received an empty array.

This problem was important because an empty order should not cause the calculation to crash.

After correction, the function successfully returned zero for an empty array.

**Issue #3 — filter()**

The `filter()` function did not correctly use the provided callback condition.

This could affect inventory filtering by returning products that did not satisfy the selected availability condition.

After correction, the function returned the expected products.

**Issue #4 — groupBy()**

The `groupBy()` function overwrote earlier items when multiple products belonged to the same category.

The correction allowed multiple products to be stored under the same category.

**Issue #5 — isEmail()**

The email validation function had an incorrect validation condition.

The original reported problem was corrected and the corresponding issue was closed.

**Issue #6 — sortAscending()**

The sorting function did not handle numerical ordering correctly.

For example, product prices must be sorted numerically rather than lexicographically.

After correction, the function correctly handled the tested numerical inputs.

### 5.3 Additional Email Validation Problem

While expanding the unit tests, I identified another weakness in the `isEmail()` function.

The existing implementation checked whether the input contained the `@` symbol:

```javascript
export function isEmail(str) {
  return str.includes("@");
}
```

However, checking only for `@` is not sufficient to validate an email address.

For example:

```javascript
isEmail('customer@')
```

The original implementation returned `true`, even though the address was incomplete.

The expected result was `false`.

The problem was demonstrated by the following unit test:

```javascript
it('rejects an email without a domain', () => {
  expect(isEmail('customer@')).toBe(false);
});
```

The test initially failed because the function accepted the incomplete address.

I corrected the function using a basic email format validation pattern:

```javascript
export function isEmail(str) {
  if (typeof str !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}
```

The updated function checks that the value is a string and that the email contains non-empty parts before and after the `@` symbol, including a dot-separated domain component.

After applying this correction, the complete test suite passed.

This additional finding is related to email validation but is separate from the original problem documented in GitHub Issue #5. It is included here as an additional correction identified during extended testing.

The new validation is suitable for the implemented test scenarios but does not support every possible valid email format defined by email standards.

### 5.4 Defect Reporting and Remaining Issue

GitHub Issues helped organise the identified defects and record the problems that required correction.

The six original resolved issues provide evidence of defects that were identified and corrected during the assignment.

The additional email validation weakness was found and corrected during the extended testing work.

The unresolved `partition()` problem remains outside the final selected testing scope.

**Screenshot placeholder — Figure 5: GitHub Issues showing reported defects and their status.**

**Screenshot placeholder — Figure 6: Example of a corrected bug and its GitHub Issue.**

**Screenshot placeholder — Figure 7: Email validation test failure before the additional correction.**

## 6. Continuous Integration with GitHub Actions

I configured a GitHub Actions workflow to automate the unit testing process.

The workflow configuration is stored in:

```text
.github/workflows/ci.yml
```

The workflow was designed to:

1. Check out the repository source code.
2. Set up the required Node.js environment.
3. Install project dependencies.
4. Run automated unit tests.
5. Generate code coverage information.
6. Upload the coverage report to Coveralls.

Automating these steps helps identify problems when changes are submitted to the repository.

### 6.1 GitHub Actions Verification

The GitHub Actions workflow was configured and successfully executed during the initial implementation of the assignment.

The workflow demonstrated that the repository could run automated tests and report code coverage.

I later expanded the test suite to 50 tests and made an additional email validation correction. I verified these changes through a complete test execution in Visual Studio Code.

The updated files are prepared for the next repository update. After that update, the GitHub Actions workflow and Coveralls report should be checked again to confirm that the automated pipeline reflects the final changes.

This separates the previously verified CI execution from the latest test results.

**Screenshot placeholder — Figure 8: GitHub Actions workflow showing successful execution.**

**Screenshot placeholder — Figure 9: GitHub Actions steps for test execution and Coveralls reporting.**

## 7. Code Coverage Analysis

Code coverage provides information about how much of the source code is executed during automated testing.

I generated the coverage report using:

```powershell
npm run coverage
```

The project used Vitest with V8 coverage reporting.

### 7.1 Coverage Results

The final coverage results from the latest test execution were:

| Coverage Type | Percentage |
|---|---:|
| Statements | 7.25% |
| Branches | 11.90% |
| Functions | 6.12% |
| Lines | 6.84% |

These percentages represent coverage across the configured library source code, not just the ten selected functions.

### 7.2 Coverage Interpretation

The overall coverage was relatively low because the library contains 47 source files, while the tests focused on ten functions from seven selected files.

Many functions and source files were intentionally excluded from the automated testing scope.

The low overall percentage therefore does not mean that the implemented tests failed. It shows that much of the complete library has not been executed by the test suite.

The difference between test results and coverage is important.

**Test results** show whether the implemented tests passed or failed.

**Code coverage** shows which parts of the source code were executed during testing.

All 50 tests passed, but the overall library coverage remained limited.

### 7.3 Comparison with Earlier Results

The original test suite contained 30 tests.

After adding more test cases, the final suite contained 50 tests.

| Measurement | Earlier Result | Updated Result |
|---|---:|---:|
| Unit tests passed | 30 | 50 |
| Statement coverage | 6.99% | 7.25% |
| Branch coverage | 10.00% | 11.90% |
| Function coverage | 6.12% | 6.12% |
| Line coverage | 6.53% | 6.84% |

The increased number of test cases improved the coverage of some existing functions and scenarios.

Function coverage remained unchanged because the additional tests mainly exercised functions that had already been included in the testing scope.

This helped improve confidence in the selected functions without requiring tests for the entire library.

### 7.4 Coveralls Integration

I connected the repository to Coveralls for reporting code coverage.

The previously published Coveralls dashboard displayed approximately 7% overall coverage.

After the final code changes are published, the coverage report should be checked again to confirm that the dashboard reflects the updated execution.

**Screenshot placeholder — Figure 10: Vitest V8 coverage report showing the overall coverage percentages.**

**Screenshot placeholder — Figure 11: Coveralls dashboard showing the repository coverage report.**

## 8. Limitations and Production Readiness

The assignment provided useful experience with testing and debugging, but the results have several limitations.

### 8.1 Testing Limitations

First, the tests covered only ten selected functions. Most functions in the utility library were not included.

Second, five tests per selected function do not cover every possible input or situation. Additional boundary tests, invalid-input tests, and more complex scenarios could improve the test suite.

Third, the proposed e-commerce system was used to define requirements and testing priorities. The complete application was not implemented, so the tests did not verify a fully integrated e-commerce workflow.

Fourth, the email validation correction checks a practical email format but is not a complete implementation of all email address standards.

Finally, GitHub Issue #7 remains unresolved. Therefore, the library still contains at least one known reported problem outside the selected testing scope.

### 8.2 Production Readiness Evaluation

Based on the results, I consider the ten selected functions more reliable for the scenarios covered by the tests.

However, I would not consider the complete utility library fully ready for production use.

Before using the library in a real e-commerce system, I would recommend additional testing of important untested functions, integration tests, security-related input validation, and further correction of known defects.

The complete library should also be tested with realistic application data and more complicated business scenarios.

The existing GitHub Actions and Coveralls integration provide a useful foundation for continuous testing and future improvements.

### 8.3 Possible Improvements

Future improvements could include:

- Adding more edge-case and boundary-value tests.
- Expanding automated testing to other high-priority functions.
- Adding integration tests for complete order calculations and inventory operations.
- Correcting the unresolved `partition()` defect.
- Improving email and other input validation functions.
- Reviewing performance and error handling for larger datasets.
- Increasing overall code coverage without changing the coverage scope only to obtain a higher percentage.

These improvements would provide greater confidence in the reliability of the library.

## 9. Conclusion

This assignment helped me understand practical unit testing, debugging, version control, continuous integration, and code coverage reporting.

I selected ten functions from an existing JavaScript utility library based on the requirements of a proposed e-commerce inventory and order management application.

Using MoSCoW prioritisation helped me identify the functions that were most important for the selected application scenario.

I implemented 50 unit tests in three test files. The tests covered normal inputs, zero values, negative numbers, decimals, empty arrays, sorting, grouping, and validation scenarios.

During the work, I identified and corrected the six defects documented in the original closed GitHub Issues. I also discovered and corrected an additional weakness in the email validation function while expanding the tests.

Another defect in `partition()` was reported through GitHub Issue #7 and remains open for future correction.

All 50 implemented unit tests passed successfully.

The final V8 coverage report showed 7.25% statement coverage, 11.90% branch coverage, 6.12% function coverage, and 6.84% line coverage across the configured library scope.

I also configured GitHub Actions for automated testing and integrated Coveralls for coverage reporting.

The results show that the selected functions performed correctly for the implemented test cases. At the same time, the low overall coverage and remaining untested functions demonstrate that further testing is necessary before considering the entire library production-ready.

Overall, the assignment improved my understanding of how automated testing, defect reporting, code corrections, version control, and continuous integration work together in software development.

## 10. Project Links

**GitHub Repository:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing

**GitHub Actions:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/actions

**GitHub Issues:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/issues

**Coveralls Report:**
https://coveralls.io/github/Shafinmaz99/ecommerce-utility-library-testing

## 11. References

1. Vitest Documentation. https://vitest.dev/
2. GitHub Actions Documentation. https://docs.github.com/en/actions
3. Coveralls Documentation. https://docs.coveralls.io/
4. Node.js Documentation. https://nodejs.org/en/docs
5. Git Documentation. https://git-scm.com/doc
6. Agile Business Consortium. MoSCoW Prioritisation. https://www.agilebusiness.org/

## Appendix A — Screenshot Evidence Checklist

The following screenshots can be added to the final academic report as evidence of the completed work.

| Figure | Screenshot |
|---|---|
| Figure 1 | Project structure in Visual Studio Code |
| Figure 2 | Example unit test implementation |
| Figure 3 | Final Vitest execution showing 50 passing tests |
| Figure 4 | Test summary showing three passing test files |
| Figure 5 | GitHub Issues overview |
| Figure 6 | Example reported and corrected defect |
| Figure 7 | Additional email validation failure before correction |
| Figure 8 | Successful GitHub Actions workflow |
| Figure 9 | GitHub Actions testing and coverage steps |
| Figure 10 | V8 coverage summary |
| Figure 11 | Coveralls coverage dashboard |

These screenshots should be taken from actual code, terminal output, GitHub history, and coverage reports. The evidence should correspond to the results described in the report.