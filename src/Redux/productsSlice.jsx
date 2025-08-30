import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: JSON.parse(localStorage.getItem("products")) || [],
  basket: JSON.parse(localStorage.getItem("basket")) || [],
  purchased: JSON.parse(localStorage.getItem("purchased")) || [],
};

export const ProductsSlice = createSlice({
  name: "PRODUCTS",
  initialState,
  reducers: {
    addProducts(state, action) {
      const existingProduct = state.products.find(
        (item) => item.id === action.payload.id
      );
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        const newProduct = { ...action.payload };
        state.products.push(newProduct);
      }
      localStorage.setItem("products", JSON.stringify(state.products));
    },
    addToBasket(state, action) {
      let res = [...state.basket, action.payload];
      localStorage.setItem("basket", JSON.stringify(res));
      state.basket = res;
    },
    increaseQuantity(state, action) {
      const item = state.basket.find((el) => el.id === action.payload.id);
      if (item) {
        item.quantity += 1;
        localStorage.setItem("basket", JSON.stringify(state.basket));
      }
    },
    decreaseQuantity(state, action) {
      const item = state.basket.find((el) => el.id === action.payload.id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        localStorage.setItem("basket", JSON.stringify(state.basket));
      }
    },
    deleteProduct(state, action) {
      let res = state.basket.filter((el) => el.id !== action.payload);
      localStorage.setItem("basket", JSON.stringify(res));
      state.basket = res;
    },
    purchaseAll(state) {
      const updated = [...state.purchased, ...state.basket];
      state.purchased = updated;
      localStorage.setItem("purchased", JSON.stringify(updated));
      state.basket = [];
      localStorage.setItem("basket", JSON.stringify([]));
    },
  },
});
export const {
  addProducts,
  addToBasket,
  increaseQuantity,
  decreaseQuantity,
  deleteProduct,
  purchaseAll,
} = ProductsSlice.actions;

export default ProductsSlice.reducer;
