import { createSlice } from "@reduxjs/toolkit";

const SymptomSlice = createSlice({
  name: "dashboard",

  initialState: {
    symptomText: "",

    aiAnalysis: {
      analyzed: false,
      department: "Not Analyzed",
      confidence: 0,
      severity: "Low",
    },

    hospitals: [],

    loading: false,

    error: null,
  },

  reducers: {
    setSymptomText: (state, action) => {
      state.symptomText = action.payload;
    },
  },
});

export const { setSymptomText } = SymptomSlice.actions;

export default SymptomSlice.reducer;