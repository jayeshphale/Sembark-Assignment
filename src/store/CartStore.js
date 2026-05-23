import { makeAutoObservable, autorun } from "mobx";

class CartStore {
  cartItems = [];
  error = null;

  constructor() {
    makeAutoObservable(this);
    this.loadCart();
    autorun(() => {
      window.localStorage.setItem(
        "ecommerce_cart",
        JSON.stringify(this.cartItems)
      );
    });
  }

  loadCart() {
    try {
      const savedCart = window.localStorage.getItem("ecommerce_cart");
      if (savedCart) {
        this.cartItems = JSON.parse(savedCart);
      }
    } catch (loadError) {
      console.error("Failed to load cart", loadError);
    }
  }

  get totalItems() {
    return this.cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }

  get totalPrice() {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
  }

  addProduct(product) {
    const existing = this.cartItems.find((item) => item.id === product.id);
    if (existing) {
      this.error = "Product already added to cart";
      return false;
    }
    this.cartItems = [...this.cartItems, { ...product, quantity: 1 }];
    this.error = null;
    return true;
  }

  removeProduct(productId) {
    this.cartItems = this.cartItems.filter((item) => item.id !== productId);
  }

  incrementQuantity(productId) {
    this.cartItems = this.cartItems.map((item) =>
      item.id === productId
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
  }

  decrementQuantity(productId) {
    this.cartItems = this.cartItems
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) }
          : item
      )
      .filter((item) => item.quantity !== 0);
  }

  clearError() {
    this.error = null;
  }
}

export default CartStore;
