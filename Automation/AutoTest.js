const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
require('chromedriver');
const fs = require('fs');
const path = require('path');

async function runTest() {
    let driver;
    const reportFile = 'test_report.html';
    let reportContent = `
    <html>
    <head>
        <title>Automation Test Report</title>
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background-color: #f4f4f9; }
            h1 { color: #333; }
            .step { background: white; padding: 10px; margin-bottom: 10px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
            .pass { color: green; font-weight: bold; }
            .fail { color: red; font-weight: bold; }
            .info { color: blue; }
            img { border: 1px solid #ddd; margin-top: 10px; border-radius: 5px; }
        </style>
    </head>
    <body>
        <h1>Automation Test Report</h1>
        <p>Execution Time: ${new Date().toLocaleString()}</p>
        <hr>
    `;

    function log(step, status, details = "") {
        const timestamp = new Date().toLocaleTimeString();
        const msg = `<div class="step"><strong>[${timestamp}] ${step}</strong>: <span class="${status.toLowerCase()}">${status}</span> ${details}</div>`;
        reportContent += msg;
        console.log(`[${timestamp}] ${step}: ${status} ${details}`);
    }

    try {
        console.log("Setting up ChromeDriver...");
        const options = new chrome.Options();
        // options.addArguments('--headless'); // Commented out to visually see the test
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();

        // Define 3 types of quizzes to test
        const configs = [
            { category: 'Science', difficulty: 'Easy' },
            { category: 'History', difficulty: 'Medium' },
            { category: 'General Knowledge', difficulty: 'Hard' } // Text must match option text
        ];

        const filePath = path.resolve('d:/Intership/QuizApp/index.html');
        const fileUrl = 'file:///' + filePath;

        for (const config of configs) {
            log(`Starting Quiz Scenario`, "INFO", `Category: ${config.category}, Difficulty: ${config.difficulty}`);

            // 1. Load Page
            await driver.get(fileUrl);
            await driver.sleep(2000); // 2s delay

            const title = await driver.getTitle();
            if (title === "Dynamic Quiz App") {
                log("Verify Page Title", "PASS");
            } else {
                log("Verify Page Title", "FAIL", `Expected 'Dynamic Quiz App', got '${title}'`);
            }

            // 2. Select Category & Difficulty
            try {
                const catSelect = await driver.findElement(By.id('category'));
                await catSelect.sendKeys(config.category);
                await driver.sleep(1500); // 1.5s delay

                const diffSelect = await driver.findElement(By.id('difficulty'));
                await diffSelect.sendKeys(config.difficulty);
                await driver.sleep(1500); // 1.5s delay

                log("Form Selection", "PASS", `Selected ${config.category} / ${config.difficulty}`);

                const startBtn = await driver.findElement(By.css("button[type='submit']"));
                await startBtn.click();
            } catch (e) {
                log("Form Interaction", "FAIL", e.message);
            }

            await driver.sleep(2500); // Wait for animation/transition

            // 3. Verify Quiz Interface
            try {
                const quizInterface = await driver.wait(until.elementLocated(By.id('quiz-interface')), 5000);
                if (await quizInterface.isDisplayed()) {
                    log("Quiz Interface Loaded", "PASS");
                }
            } catch (e) {
                log("Quiz Interface Loaded", "FAIL", "Interface did not appear");
            }

            // 4. Answer Questions
            for (let i = 1; i <= 5; i++) {
                await driver.sleep(2000); // Slow down reading question

                try {
                    const questionText = await driver.findElement(By.id('question-text')).getText();
                    // log(`Question ${i}`, "INFO", `"${questionText}"`);

                    const options = await driver.findElements(By.css(".option-btn"));
                    if (options.length > 0) {
                        // Pick a random option or fixed one
                        const choice = Math.floor(Math.random() * options.length);
                        await options[choice].click();
                        await driver.sleep(1000); // Pause after selection
                    }

                    const nextBtn = await driver.findElement(By.id('next-btn'));
                    await nextBtn.click();
                } catch (e) {
                    log(`Question ${i}`, "FAIL", e.message);
                }
            }

            // 5. Verify Results
            await driver.sleep(3000); // Wait for results
            try {
                const resultPage = await driver.findElement(By.id('result-page'));
                if (await resultPage.isDisplayed()) {
                    const score = await driver.findElement(By.id('final-score')).getText();
                    log("Quiz Completed", "PASS", `Final Score: ${score}`);

                    // Capture Screenshot
                    const screenshot = await driver.takeScreenshot();
                    const screenName = `screenshot_${config.category.replace(/\s/g, '')}.png`;
                    const screenPath = path.join(__dirname, screenName);
                    fs.writeFileSync(screenPath, screenshot, 'base64');
                    reportContent += `<div><strong>Result Screenshot (${config.category}):</strong><br><img src="${screenName}" width="600" /></div>`;
                    log("Screenshot Captured", "PASS", screenName);
                }
            } catch (e) {
                log("Result Page Error", "FAIL", e.message);
            }

            reportContent += "<hr>";
            log("Scenario Finished", "SUCCESS", "-----------------------------------");
            await driver.sleep(2000); // Cool down before next loop
        }

    } catch (e) {
        log("Global Error", "ERROR", e);
    } finally {
        reportContent += "</body></html>";
        fs.writeFileSync(path.join(__dirname, reportFile), reportContent);
        console.log(`\nReport generated successfully: ${path.join(__dirname, reportFile)}`);

        if (driver) {
            await driver.quit();
        }
    }
}

runTest();
