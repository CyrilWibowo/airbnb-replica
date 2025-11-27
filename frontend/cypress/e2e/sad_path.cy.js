import { describe, it, beforeEach, afterEach } from 'cypress';

describe('Sad Path', () => {
  const userName = 'saduser';
  const userEmail = `user+${Date.now()}@example.com`;
  const userPassword = 'Password123!';
  const listingTitle = 'Hogwarts sad potion room';

  beforeEach(() => {
    cy.session([userEmail, userPassword], () => {
      // Register successfully before each "it"
      cy.visit('/');
      cy.contains('Register here').click();
      cy.get('input[name="name"]').type(userName);
      cy.get('input[name="email"]').type(userEmail);
      cy.get('input[name="password"]').type(userPassword);
      cy.get('input[name="confirmPassword"]').type(userPassword);
      cy.get('button').contains('Register').click();

      // Ensure registration succeeded
      cy.url().should('include', '/my-listings');
      cy.window().its('localStorage.token').should('exist');
    });
  });

  it('Creates a new listing', () => {
    cy.visit('/my-listings');
    cy.contains('Create New Listing').click();
    cy.get('input[name="title"]').type(listingTitle + Date.now());
    cy.get('input[name="address"]').type('67 Broomstick rd');
    cy.get('input[name="price"]').type('100');
    cy.get('input[name="thumbnail"]').type('https://yavuzceliker.github.io/sample-images/image-1000.jpg');
    cy.contains('Create Listing').click();

    cy.contains(listingTitle).should('be.visible');
  });

  it('Attempt to publish a listing with dates in the past, unsuccessfully', () => {
    cy.visit('/my-listings');
    cy.scrollTo('bottom');
    cy.contains('Publish').click();

    cy.contains('Publish Listing').should('be.visible');

    // Set availability dates
    const startDate = '2024-10-02';
    const endDate = '2024-10-03';

    cy.get('input[name="startDate"]').type(startDate);
    cy.get('input[name="endDate"]').type(endDate);

    // Publish button should stay disabled (and hence visible)
    cy.contains('Publish Listing').click();
    cy.contains('Publish Listing').should('be.visible');
  });
});
