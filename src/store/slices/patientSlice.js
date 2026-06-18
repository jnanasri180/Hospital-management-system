import { createSlice } from "@reduxjs/toolkit";
import { loadAdminDatabase } from "../adminDatabaseApi";

const initialState = {
  patients: [],
};

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadAdminDatabase.fulfilled, (state, action) => {
      if (action.payload?.patients) {
        state.patients = action.payload.patients;
      }
    });
  },
});

export default patientSlice.reducer;