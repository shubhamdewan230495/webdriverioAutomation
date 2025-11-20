class ProductPage {
  get pincodeInput() { 
      return $('input[placeholder="Enter Delivery Pincode"]'); 
  }

  get checkBtn() { 
      return $('//span[text()="Check"]'); 
  }

  get addToCartBtn() { 
      return $("//button[text()='Add to cart']"); 
  }

  get cartPageHeader() { 
      return $("//div[contains(text(),'Deliver to: ')]"); 
  }

  async enterPincode(code) {
      await this.pincodeInput.waitForDisplayed({ timeout: 8000 });
      await this.pincodeInput.setValue(code);
  }

  async clickCheck() {
      await this.checkBtn.waitForClickable({ timeout: 5000 });
      await this.checkBtn.click();

      // Wait until Add to Cart becomes enabled:
      await browser.waitUntil(
          async () => await this.addToCartBtn.isEnabled(),
          { timeout: 10000, timeoutMsg: "Add to Cart did not become enabled after updating pincode" }
      );
  }

  async addToCart() {
      await this.addToCartBtn.waitForClickable({ timeout: 8000 });
      await this.addToCartBtn.click();
  }

  async isCartPageDisplayed() {
    try{
      await this.cartPageHeader.waitForDisplayed({timeout: 10000})
      return true
    }catch(err){
      return false
    }
  }
}

export default new ProductPage();
