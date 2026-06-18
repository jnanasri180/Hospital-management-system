import { createSlice } from "@reduxjs/toolkit";
import { loadAdminDatabase } from "../adminDatabaseApi";

const initialState = {
  requests: [
    { id: 1, patient: "Akhil", type: "Cardiac", status: "pending", hospital: "City Care Hospital" },
    { id: 2, patient: "Maya", type: "Accident", status: "resolved", hospital: "Apollo Emergency Center" },
    { id: 3, patient: "Noah", type: "Breathing", status: "pending", hospital: "Sunrise Multi Speciality" },
  ],
};

const sosSlice = createSlice({
  name: "sos",
  initialState,
  reducers: {
    addSOS: (state, action) => {
      state.requests.push({ id: Date.now(), ...action.payload, status: "pending" });
    },
    updateSOSStatus: (state, action) => {
      const request = state.requests.find((item) => item.id === action.payload.id);

      if (request) {
        request.status = action.payload.status;
      }
    },
    deleteSOS: (state, action) => {
      state.requests = state.requests.filter((request) => request.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadAdminDatabase.fulfilled, (state, action) => {
      if (action.payload?.sos) {
        state.requests = action.payload.sos;
      }
    });
  },
});

export const { addSOS, updateSOSStatus, deleteSOS } = sosSlice.actions;
export default sosSlice.reducer;