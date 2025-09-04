import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartItemsSlice = createSlice({
  name: "cartItems",
  initialState,
  reducers: {
    addCartItem: (state, action) => {
      state.cartItems.push(action.payload);
    },
    deleteCartItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
    },
    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

export const { addCartItem, deleteCartItem, clearCart } =
  cartItemsSlice.actions;
export default cartItemsSlice.reducer;
