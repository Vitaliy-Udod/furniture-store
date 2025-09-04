import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./itemsSlice";
import cartItemsReducer from "./cartItemsSlice";

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    cartItems: cartItemsReducer,
  },
});
