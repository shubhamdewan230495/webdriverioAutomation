class SearchResultsPage {
  get results() { 
      return $$("//a[@target='_blank']"); 
  }

  async waitForResults() {
      await browser.waitUntil(
          async () => (await this.results.length) > 5,
          { timeout: 10000, timeoutMsg: 'No search results loaded' }
      );
  }

  async clickFirstProduct() {
      const first = await $("//a[@target='_blank']");
      await first.scrollIntoView();
      await first.click();
  }
}

export default new SearchResultsPage();
