describe("Home page ecommerce flow", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/categories", {
      statusCode: 200,
      body: [
        { id: 1, name: "Clothes" },
        { id: 2, name: "Electronics" },
      ],
    }).as("getCategories");

    cy.intercept("GET", "**/products?categoryId=**", {
      statusCode: 200,
      body: [
        {
          id: 10,
          title: "Category Product",
          price: 55.0,
          description: "A filtered product sample.",
          images: ["https://placehold.co/600x400"],
          category: { id: 1, name: "Clothes" },
        },
      ],
    }).as("getProductsByCategory");

    cy.intercept("GET", "**/products", {
      statusCode: 200,
      body: [
        {
          id: 1,
          title: "Sample Product",
          price: 29.99,
          description: "A sample item for the storefront.",
          images: ["https://placehold.co/600x400"],
          category: { id: 1, name: "Clothes" },
        },
      ],
    }).as("getProducts");

    cy.visit("/");
  });

  it("loads the home page", () => {
    cy.contains("Your one-stop shopping destination").should("be.visible");
    cy.wait(["@getCategories", "@getProducts"]);
  });

  it("renders products", () => {
    cy.get("article").should("have.length.at.least", 1);
    cy.contains("Sample Product").should("be.visible");
  });

  it("filters products by category", () => {
    // toggle the first category checkbox
    cy.get('aside').within(() => {
      cy.get('input[type="checkbox"]').first().check({ force: true });
    });

    cy.wait('@getProductsByCategory');
    cy.contains('Category Product').should('be.visible');
  });

  it('persists cart after refresh', () => {
    cy.contains('Add to Cart').click();
    cy.contains('Product added to cart.').should('be.visible');
    cy.contains('Cart (1)').should('be.visible');
    cy.reload();
    cy.contains('Cart (1)').should('be.visible');
  });

  it('navigates to product details and back', () => {
    cy.contains('View details').first().click();
    cy.url().should('include', '/product/');
    cy.contains('Back to Home').should('be.visible');
    cy.contains('Back to Home').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('removes product from cart', () => {
    // ensure cart has an item
    cy.visit('/');
    cy.contains('Add to Cart').click();
    cy.contains('Cart (1)').should('be.visible');
    cy.get('button').contains('Cart').click();
    cy.contains('Remove').click();
    cy.contains('Cart (0)').should('be.visible');
  });

  it('responsive mobile viewport', () => {
    cy.viewport(375, 812);
    cy.visit('/');
    cy.get('nav').should('be.visible');
    // open mobile menu
    cy.get('nav button[aria-label="Toggle menu"]').click();
    cy.contains('Home').should('be.visible');
  });

  it("adds a product to cart", () => {
    cy.contains("Add to Cart").click();
    cy.contains("Product added to cart.").should("be.visible");
    cy.contains("Cart (1)").should("be.visible");
  });
});
