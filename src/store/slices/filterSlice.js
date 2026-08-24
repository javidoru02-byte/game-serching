
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  genres: "",
  platforms: "",
  ordering: "-added", 
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1; 
    },
    setGenres(state, action) {
      state.genres = action.payload;
      state.page = 1;
    },
    setPlatforms(state, action) {
      state.platforms = action.payload;
      state.page = 1;
    },
    setOrdering(state, action) {
      state.ordering = action.payload;
      state.page = 1;
    },
    nextPage(state) {
      state.page += 1;
    },
  },
});

export const { setSearch, setGenres, setPlatforms, setOrdering, nextPage } = filtersSlice.actions;
export default filtersSlice.reducer;