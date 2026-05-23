describe('Cart and filtering flows', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/categories', {
      statusCode: 200,
      body: [
        { id: 1, name: 'Clothes' },
        { id: 2, name: 'Electronics' },
      ],
    }).as('getCategories');

    cy.intercept('GET', '**/products?categoryId=**', {
      statusCode: 200,
      body: [
        {
          id: 10,
          title: 'Category Product',
          price: 55.0,
          description: 'A filtered product sample.',
          images: ['https://placehold.co/600x400'],
          category: { id: 1, name: 'Clothes' },
        },
      ],
    }).as('getProductsByCategory');

    cy.intercept('GET', '**/products', {
      statusCode: 200,
      body: [
        {
          id: 1,
          title: 'Sample Product',
          price: 29.99,
          description: 'A sample item for the storefront.',
          images: ['https://placehold.co/600x400'],
          category: { id: 1, name: 'Clothes' },
        },
      ],
    }).as('getProducts');

    cy.visit('/');
  });

  it('supports multiple category selection', () => {
    cy.get('aside').within(() => {
      cy.get('input[type="checkbox"]').first().check({ force: true });
      cy.get('input[type="checkbox"]').eq(1).check({ force: true });
    });
    cy.wait('@getProductsByCategory');
    cy.contains('Category Product').should('be.visible');
  });

  it('cart persists across reloads and can be cleared', () => {
    cy.contains('Add to Cart').click();
    cy.contains('Cart (1)').should('be.visible');
    cy.reload();
    cy.contains('Cart (1)').should('be.visible');
    cy.get('nav button').contains('Cart').click();
    cy.contains('Remove').click();
    cy.contains('Cart (0)').should('be.visible');
  });
});
