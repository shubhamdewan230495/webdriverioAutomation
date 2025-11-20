import { Given, When, Then } from "@wdio/cucumber-framework";
import HomePage from "../pageobjects/HomePage";
import SearchResultsPage from "../pageobjects/SearchResultPage";
import { expect } from "@wdio/globals";

Given('I am on the Flipkart homepage', async () => {
    await HomePage.open();
});

When('I close the login popup', async () => {
    await HomePage.closeLoginPopup();
});

When('I search for {string}', async (item) => {
    await HomePage.search(item);
});

Then('search results should be displayed', async () => {
    await SearchResultsPage.waitForResults();
});

Then('at least one result title should contain {string}', async (word) => {
    const titles = await $$("//a[@target='_blank']").map(async t => t.getText());
    const found = (await Promise.all(titles)).some(title => 
        title.toLowerCase().includes(word.toLowerCase())
    );
    expect(found).toBe(true);
});
