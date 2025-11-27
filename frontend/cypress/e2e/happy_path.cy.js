import { describe, it, beforeEach, afterEach } from 'cypress';

describe('Happy Path', () => {
  const userName = 'testuser';
  const userEmail = `user+${Date.now()}@example.com`;
  const userPassword = 'Password123!';
  const listingTitle = 'Hogwarts potion room';
  const updatedTitle = 'Hagrids house';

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

  it('Creates a new listing successfully', () => {
    cy.visit('/my-listings');
    cy.contains('Create New Listing').click();
    cy.get('input[name="title"]').type(listingTitle + Date.now());
    cy.get('input[name="address"]').type('123 test st');
    cy.get('input[name="price"]').type('100');
    cy.get('input[name="thumbnail"]').type('https://yavuzceliker.github.io/sample-images/image-1021.jpg');
    cy.contains('Create Listing').click();

    cy.contains(listingTitle).should('be.visible');
  });

  it('Updates the thumbnail and title of the listing successfully', () => {
    cy.visit('/my-listings');
    cy.scrollTo('bottom');
    cy.contains('Edit').click();

    cy.scrollTo('bottom');
    cy.get('input[name="thumbnail"]').type('https://yavuzceliker.github.io/sample-images/image-1020.jpg');

    cy.get('input[name="title"]')
      .clear()
      .type(updatedTitle + Date.now());
    cy.contains('Save Changes').click();

    cy.contains(updatedTitle).should('be.visible');
  });

  it('Publish a listing successfully', () => {
    cy.visit('/my-listings');
    cy.scrollTo('bottom');
    cy.contains('Publish').click();

    cy.contains('Publish Listing').should('be.visible');

    // Set availability dates
    const startDate = '2025-12-20';
    const endDate = '2025-12-30';

    cy.get('input[name="startDate"]').type(startDate);
    cy.get('input[name="endDate"]').type(endDate);

    cy.contains('Publish Listing').should('not.be.disabled');
    cy.contains('Publish Listing').click();
  });

  it('Unpublish a listing successfully', () => {
    cy.visit('/my-listings');
    cy.scrollTo('bottom');

    cy.contains('Publish').click();
    cy.contains('Publish Listing').should('be.visible');
    const startDate = '2025-12-20';
    const endDate = '2025-12-30';

    cy.get('input[name="startDate"]').type(startDate);
    cy.get('input[name="endDate"]').type(endDate);
    cy.get('button').contains('Publish Listing').click();

    cy.contains('Unpublish').click();
    cy.contains('Listing unpublished').should('be.visible');
  });

  it('Make a booking successfully', () => {
    cy.visit('/listings');
    cy.contains(updatedTitle).click();
    cy.get('input[name="checkIn"]').type('2025-12-21');
    cy.get('input[name="checkOut"]').type('2025-12-25');
    cy.contains('Confirm Booking').click();

    cy.contains('Booking confirmed').should('be.visible');
  });

  it('Log out', () => {
    cy.visit('/my-listings');
    cy.contains('Logout').click();
    cy.contains('Login').should('be.visible');
  });

  it('Log back in successfully', () => {
    cy.visit('/');
    cy.contains('Login').click();
    cy.get('input[name="email"]').type(userEmail);
    cy.get('input[name="password"]').type(userPassword);
    cy.contains('Login').click();

    cy.contains('Dashboard').should('be.visible');
  });
});
