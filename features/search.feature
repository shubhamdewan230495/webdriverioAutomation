Feature: Flipkart Product Search

  Scenario: Search for a product and verify results
    Given I am on the Flipkart homepage
    When I close the login popup
    And I search for "laptop"
    Then search results should be displayed
    And at least one result title should contain "laptop"
