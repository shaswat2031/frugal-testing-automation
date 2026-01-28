package com.example;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.Status;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

import java.io.File;
import java.time.Duration;

public class QuizTest {

    private WebDriver driver;
    private WebDriverWait wait;
    private ExtentReports extent;
    private ExtentTest test;

    @BeforeClass
    public void setup() {
        // Setup Reporting
        ExtentSparkReporter htmlReporter = new ExtentSparkReporter("test-output/QuizReport.html");
        extent = new ExtentReports();
        extent.attachReporter(htmlReporter);

        // Setup WebDriver
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        // Initial Load
        String filePath = new File("d:/Intership/QuizApp/index.html").getAbsolutePath();
        driver.get("file:///" + filePath);
    }

    @DataProvider(name = "quizData")
    public Object[][] createQuizData() {
        return new Object[][] {
                { "science", "easy" },
                { "general", "medium" },
                { "science", "hard" }
        };
    }

    @Test(dataProvider = "quizData")
    public void runQuizScenario(String category, String difficulty) {
        test = extent.createTest("Quiz Scenario: " + category + " - " + difficulty);
        test.log(Status.INFO, "Starting quiz for Category: " + category + ", Difficulty: " + difficulty);

        try {
            // Ensure we are on landing page
            WebElement landing = driver.findElement(By.id("landing-page"));
            if (!landing.getAttribute("class").contains("active")) {
                driver.navigate().refresh();
                sleep(1500);
            }

            sleep(1000); // Slow down for visibility

            // Select Category
            Select categorySelect = new Select(driver.findElement(By.id("category")));
            categorySelect.selectByValue(category);
            test.log(Status.PASS, "Selected Category: " + category);
            sleep(1500);

            // Select Difficulty
            Select difficultySelect = new Select(driver.findElement(By.id("difficulty")));
            difficultySelect.selectByValue(difficulty);
            test.log(Status.PASS, "Selected Difficulty: " + difficulty);
            sleep(1500);

            // Click Start
            driver.findElement(By.cssSelector("button[type='submit']")).click();
            test.log(Status.INFO, "Clicked Start Button");
            sleep(2000);

            // Answer Questions
            wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("quiz-interface")));

            // Assume 5 questions
            for (int i = 1; i <= 5; i++) {
                test.log(Status.INFO, "Processing Question " + i);

                // Read Question
                WebElement qText = driver.findElement(By.id("question-text"));
                test.log(Status.INFO, "Question Text: " + qText.getText());
                sleep(2000); // Read time simulation

                // Pick an option (Cycle through 1-4)
                int optionIndex = (i % 4) + 1;
                if (optionIndex > 4)
                    optionIndex = 1; // Safety, though % 4 + 1 is 1..4

                // Wait for options to be populated
                wait.until(ExpectedConditions.numberOfElementsToBeMoreThan(By.cssSelector(".option-btn"), 0));

                WebElement option = driver.findElement(By.cssSelector(".option-btn:nth-child(" + optionIndex + ")"));
                String optionText = option.getText();
                option.click();

                test.log(Status.INFO, "Selected Option: " + optionText);
                sleep(1500);

                // Click Next
                WebElement nextBtn = driver.findElement(By.id("next-btn"));
                wait.until(ExpectedConditions.elementToBeClickable(nextBtn));
                nextBtn.click();
                sleep(2000); // Transition time
            }

            // Verify Results
            WebElement resultPage = driver.findElement(By.id("result-page"));
            wait.until(ExpectedConditions.visibilityOf(resultPage));
            test.log(Status.PASS, "Quiz Completed. Result Page Visible.");
            sleep(3000); // Allow user to see results

            String score = driver.findElement(By.id("final-score")).getText();
            test.log(Status.PASS, "Final Score: " + score);

            // Click Restart to be ready for next
            driver.findElement(By.cssSelector("#result-page .primary-btn")).click();
            test.log(Status.INFO, "Restarting Quiz...");
            sleep(2000);

        } catch (Exception e) {
            test.log(Status.FAIL, "Test Failed: " + e.getMessage());
            // Take screenshot logic could go here
            Assert.fail(e.getMessage());
        }
    }

    private void sleep(int ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
        }
    }

    @AfterClass
    public void tearDown() {
        if (driver != null)
            driver.quit();
        if (extent != null)
            extent.flush();
    }
}
