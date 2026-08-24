import { configureStore } from "@reduxjs/toolkit";
import { gamesApi } from "./api/GamesApi";
import filtersReducer from "./slices/filterSlice";

export const store = configureStore({
  reducer: {
    [gamesApi.reducerPath]: gamesApi.reducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(gamesApi.middleware),
});
