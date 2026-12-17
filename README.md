
# E-Commerce Utility Library — Unit Testing Project

This repository contains my unit testing assignment for an existing JavaScript utility library.

The main purpose of the project is to select important functions, create automated unit tests, identify and correct defects, and evaluate the results using code coverage.

I used Vitest for unit testing, GitHub Issues for defect tracking, GitHub Actions for continuous integration, and Coveralls for coverage reporting.

## 1. Project Overview

The original library contains 47 JavaScript source files organised into different utility categories.

For this assignment, I considered an e-commerce inventory and order management system as the proposed application.

The application would require reliable calculations, product filtering, category grouping, price sorting, quantity validation, and customer email validation.

I focused on ten important functions rather than attempting to test the entire library.

## 2. MoSCoW Prioritisation

I used the MoSCoW method to classify the 47 source files according to their importance for the proposed application.

| Priority | Source Files |
|---|---:|
| Must Have | 7 |
| Should Have | 19 |
| Could Have | 17 |
| Won't Have | 4 |
| **Total** | **47** |

The ten selected functions were taken from seven Must Have source files.

The detailed classification and justification are available in the [Unit Testing Report](docs/unit-testing-report.md).

## 3. Selected Functions

The following ten functions were selected for testing:

| Function | Purpose |
|---|---|
| `add()` | Add numerical values |
| `subtract()` | Calculate differences |
| `multiply()` | Calculate price multiplied by quantity |
| `roundTo()` | Round monetary values |
| `sum()` | Calculate totals |
| `filter()` | Filter products based on conditions |
| `groupBy()` | Group products by category |
| `sortAscending()` | Sort numerical values |
| `isInteger()` | Validate integer quantities |
| `isEmail()` | Validate customer email addresses |

These functions are important for basic operations in the proposed e-commerce application.

## 4. Unit Testing

I used Vitest to write automated unit tests.

The test suite contains 50 test cases covering the ten selected functions.

The tests include normal inputs, negative numbers, decimal values, empty arrays, boundary conditions, sorting, grouping, and validation scenarios.

### Test Files

The tests are organised into three files:

- `tests/basicMathUtils.test.js`
- `tests/orderCalculations.test.js`
- `tests/inventoryAndCustomer.test.js`

### Test Results

| Result | Number |
|---|---:|
| Total Tests | 50 |
| Passed | 50 |
| Failed | 0 |
| Test Files Passed | 3 |

All 50 implemented tests passed successfully.

## 5. Installation and Running Tests

### Requirements

- Node.js
- npm

### Install Dependencies

Open the project folder in a terminal and run:

```
npm install
```

### Run Unit Tests

```
npm test
```

### Generate Code Coverage

```
npm run coverage
```

The coverage command runs the tests with coverage reporting enabled.

## 6. Code Coverage

The latest Vitest V8 coverage results were:

| Coverage Type | Result |
|---|---:|
| Statements | 7.25% |
| Branches | 11.90% |
| Functions | 6.12% |
| Lines | 6.84% |

The overall coverage is relatively low because the tests focus on ten selected functions, while the complete library contains many additional functions.

Passing all implemented tests does not mean that the entire library is fully tested.

The detailed coverage analysis is included in the Unit Testing Report.

## 7. Defects and GitHub Issues

During the assignment, I used GitHub Issues to report identified defects.

Seven issues were documented:

| Issue | Function | Status |
|---|---|---|
| #1 | `add()` | Closed |
| #2 | `sum()` | Closed |
| #3 | `filter()` | Closed |
| #4 | `groupBy()` | Closed |
| #5 | `isEmail()` | Closed |
| #6 | `sortAscending()` | Closed |
| #7 | `partition()` | Open |

Six originally reported defects were corrected.

The `partition()` issue remains open because it was not included in the selected testing scope.

During additional testing, I also found that the email validation function incorrectly accepted an incomplete address such as `customer@`.

I improved the validation and added a test to check this case.

More information about the defects and corrections is available in the Unit Testing Report.

## 8. GitHub Actions

I configured a GitHub Actions workflow for automated testing.

The workflow configuration is available at:

`.github/workflows/ci.yml`

It is designed to:

1. Check out the repository.
2. Set up Node.js.
3. Install dependencies.
4. Execute the unit tests.
5. Generate code coverage.
6. Send coverage information to Coveralls.

The workflow was successfully executed during the initial implementation of the project.

The latest test suite contains 50 tests. Its results can also be verified through GitHub Actions after the updated changes are published.

## 9. Coveralls

Coveralls is integrated with the repository to report code coverage.

The previously published dashboard showed approximately 7% overall coverage.

The updated V8 coverage results are documented in Section 6.

**Coveralls Dashboard:**
https://coveralls.io/github/Shafinmaz99/ecommerce-utility-library-testing

## 10. Project Structure

The main project files and folders are organised as follows:

```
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
|-- README.md
|-- package.json
|-- vitest.config.js
```

## 11. Limitations

This assignment focused on selected important functions rather than testing the entire library.

Although all 50 implemented tests passed, many other source files and functions remain untested.

The email validation implementation covers the selected test scenarios but does not support every possible valid email format.

In addition, the reported `partition()` defect remains unresolved.

More tests and further defect corrections would be necessary before considering the complete library production-ready.

## 12. Documentation

The full report contains:

- Application requirements
- MoSCoW prioritisation
- Selected functions and justification
- Unit testing methodology
- Test results
- Identified defects and corrections
- GitHub Actions configuration
- Code coverage analysis
- Limitations and conclusion
- Screenshot evidence checklist

**Full Report:** [Unit Testing Report](docs/unit-testing-report.md)

## 13. Project Links

**GitHub Repository:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing

**GitHub Actions:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/actions

**GitHub Issues:**
https://github.com/Shafinmaz99/ecommerce-utility-library-testing/issues

**Coveralls:**
https://coveralls.io/github/Shafinmaz99/ecommerce-utility-library-testing
