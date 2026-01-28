# Automation Test Instructions

This project contains Selenium WebDriver tests for the Dynamic Quiz Application.

## Prerequisites
- Java JDK 11 or higher
- Maven
- Chrome Browser

## Project Structure
- `pom.xml`: Maven dependencies (Selenium, TestNG, WebDriverManager, ExtentReports)
- `src/test/java/com/example/QuizTest.java`: Main test script

## How to Run
1. Open a terminal in the `Automation` directory.
2. Run the tests using Maven:
   ```bash
   mvn test
   ```
3. **View Report**: After execution, open `test-output/QuizReport.html` to see the detailed test report.

## Test Scenario
The test now runs 3 scenarios:
1. **Science - Easy**
2. **General - Medium**
3. **Science - Hard**

For each scenario:
- Selects category & difficulty.
- Runs through 5 questions (slowed down for visibility).
- Verifies the score and result page.
- Restarts the quiz for the next iteration.

## Notes
- Ensure the `QuizApp` path in `QuizTest.java` matches your local path (`d:/Intership/QuizApp/index.html`).
- The execution is intentionally slowed down (`Thread.sleep`) for visual verification.
