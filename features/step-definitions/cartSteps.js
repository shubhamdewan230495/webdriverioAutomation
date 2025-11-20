import { When, Then } from "@wdio/cucumber-framework";
import SearchResultsPage from "../pageobjects/SearchResultPage";
import ProductPage from "../pageobjects/ProductPage";
import { expect } from "@wdio/globals";

When('I select the first product from the results', async () => {
    await SearchResultsPage.clickFirstProduct();

    // Flipkart opens product in new tab
    const handles = await browser.getWindowHandles();
    if (handles.length > 1) {
        await browser.switchToWindow(handles[1]);
    }
});

When('I enter pincode {string}', async (pincode) => {
    await ProductPage.enterPincode(pincode);
});

When('I confirm the pincode', async () => {
    await ProductPage.clickCheck();
});

When('I add the product to the cart', async () => {
    await ProductPage.addToCart();
});

Then('the cart page should be displayed', async () => {
    const displayed = await ProductPage.isCartPageDisplayed();
    expect(displayed).toBe(true);
});
