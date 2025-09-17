import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./itemsSlice";
import cartItemsReducer from "./cartItemsSlice";
import filtersReducer from "./filtersSlice";

export const store = configureStore({
  reducer: {
    items: itemsReducer,
    cartItems: cartItemsReducer,
    filters: filtersReducer,
  },
});
