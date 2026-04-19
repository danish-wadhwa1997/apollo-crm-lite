import { createSlice } from "@reduxjs/toolkit";

const initialLeadState = {
  leads: [],
  selectedLead: {},
  filter: "",
  search: "",
};

const leadSlice = createSlice({
  name: "leads",
  initialState: initialLeadState,
  reducers: {
    getLeads: (state, action) => {
      state.leads = action.payload;
    },
    filter: (state, action) => {
      state.filter = action.payload;
    },
    search: (state, action) => {
      state.search = action.payload;
    },
  },
});


export const {getLeads, filter, search} = leadSlice.actions;
export const leadReducer=leadSlice.reducer;