// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {
  // launch browser
  const browser = await chromium.launch({ headless: false, executablePath : "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"});
  const context = await browser.newContext();
  const page = await context.newPage();

  // go to Hacker News
  await page.goto("https://news.ycombinator.com/newest");

  // grab first 100 articles timestamp
const articleTimes = await page.$$eval('span.age', elements =>
  elements.slice(0, 100).map(el => new Date(el.title))
);

// validate order
let isSorted = true;
for (let i = 0; i < articleTimes.length - 1; i++) {
  if (articleTimes[i] < articleTimes[i + 1]) {
    isSorted = false;
    break;
  }
}

if (isSorted) {
  console.log("First 100 articles are sorted from newest to oldest");
} else {
  console.log("Articles are NOT sorted correctly");
}

// close browser after validating
await browser.close();

}

(async () => {
  await sortHackerNewsArticles();
})();
