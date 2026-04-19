import { configureStore } from "@reduxjs/toolkit";
import { leadReducer } from "../features/leads/lead-slice";
import { themeReducer } from "../features/theme/theme-slice";

export const store = configureStore({
  reducer: {
    lead: leadReducer,
    theme: themeReducer,
  },
});
