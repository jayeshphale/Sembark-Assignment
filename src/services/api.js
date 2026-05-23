const BASE_URL = "https://api.escuelajs.co/api/v1";

const validateResponse = async (response) => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Failed to fetch API data.");
  }
  return response.json();
};

export const getProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return validateResponse(response);
};

export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);
  return validateResponse(response);
};

export const getProductsByCategory = async (categoryId) => {
  const response = await fetch(`${BASE_URL}/products?categoryId=${categoryId}`);
  return validateResponse(response);
};

export const getProductsByCategoryIds = async (categoryIds) => {
  const responses = await Promise.all(
    categoryIds.map((categoryId) => getProductsByCategory(categoryId))
  );
  const flattened = responses.flat();
  const uniqueProducts = Array.from(
    new Map(flattened.map((product) => [product.id, product])).values()
  );
  return uniqueProducts;
};

export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  return validateResponse(response);
};
