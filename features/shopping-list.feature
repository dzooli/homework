@shopping_cart
@TESTPROJECT-1234
Feature: Add to Shopping List
  As a webshop customer
  I want to add products to my shopping list
  So that I can keep track of items I intend to buy

  Background:
    Given I have opened a Chrome/Chromium browser in an InPrivate window
    And I have navigated to "https://aldi.us/"
    And I have selected the "Delivery" delivery option
    And I click "Confirm"
    And I start with an empty shopping list

  @TC-001
  @nologin
  @singleitem
  @positive
  Scenario: Add a single product without login
    When I search for "bananas" in the search bar
    And I wait for the results to load
    And I click "Add" on item "1" in the "Results for" section
    And I click on the "Shopping cart" icon in the navigation bar
    Then the shopping list panel is opened
    And the shopping list panel contains "1" item

  @TC-002
  @authenticated
  @singleitem
  @positive
  Scenario: Add a single product when logged in
    Given I am logged in with a registered test user
    When I search for "bananas" in the search bar
    And I wait for the results to load
    And I click "Add" on item "1" in the "Results for" section
    And I click on the "Shopping cart" icon in the navigation bar
    Then the shopping list panel is opened
    And the shopping list panel contains "1" item

  @TC-003
  @authenticated
  @multiitem
  @positive
  Scenario: Add multiple products when logged in
    Given I am logged in with a registered test user
    When I search for "butter" in the search bar
    And I wait for the results to load
    And I click "Add" on item "1" in the "Results for" section
    And I click "Add" on item "2" in the "Results for" section
    And I click on the "Shopping cart" icon in the navigation bar
    Then the shopping list panel is opened
    And the shopping list panel contains "2" items

  @TC-004
  @nologin
  @singleitem
  @network
  @edge
  Scenario: Add a product during a simulated network failure (DevTools Offline)
    When I search for "bananas" in the search bar
    And I wait for the results to load
    And I open Chrome/Chromium DevTools
    And I navigate to the "Network" tab
    And I select "Offline" from the throttling dropdown
    And I click "Add" on item "1" in the "Results for" section
    And I click on the "Shopping cart" icon in the navigation bar
    Then the text "Couldn't update your cart due to a technical issue. Please try again." is visible
    And the shopping list panel is opened
    And the text "Loading your cart" is visible
