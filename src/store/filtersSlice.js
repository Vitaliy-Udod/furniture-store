import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: "All",
  searchValue: "",
  sort: "Title",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategories(state, actions) {
      state.categories = actions.payload;
    },
    setSearchValue(state, actions) {
      state.searchValue = actions.payload;
    },
    setSort(state, actions) {
      state.sort = actions.payload;
    },
  },
});

export const { setCategories, setSearchValue, setSort } = filtersSlice.actions;
export default filtersSlice.reducer;
