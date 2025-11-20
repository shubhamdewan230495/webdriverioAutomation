Feature: Flipkart Add to Cart

  Scenario: Add a product to cart
    Given I am on the Flipkart homepage
    When I close the login popup
    And I search for "headphones"
    And I select the first product from the results
    And I enter pincode "201301"
    And I confirm the pincode
    And I add the product to the cart
    Then the cart page should be displayed
