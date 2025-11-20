class HomePage {
  get closeLoginBtn() { return $('button._2KpZ6l._2doB4z'); } 
  get searchBar() { return 'input[title="Search for Products, Brands and More"]'; }
  get searchSubmitBtn() { return 'button[type="submit"]'; }

  async open() {
      await browser.url("https://www.flipkart.com");
  }

  async closeLoginPopup() {
      try {
          await this.closeLoginBtn.waitForClickable({ timeout: 3000 });
          await this.closeLoginBtn.click();
      } catch (err) {
          // popup not found, ignore
      }
  }

  async search(text) {
      await $(this.searchBar).setValue(text);
      await $(this.searchSubmitBtn).click();
  }
}

export default new HomePage();
