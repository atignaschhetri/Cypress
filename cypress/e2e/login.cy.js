describe('Sauce Demo Login Automation', () => {
  beforeEach(() => {

    cy.visit('https://saucedemo.com');
  });

  it('should log in successfully with valid credentials', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('Sangita');
    cy.get('[data-test="lastName"]').type('Adhikari');
    cy.get('[data-test="postalCode"]').type('446600');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

  });
});
