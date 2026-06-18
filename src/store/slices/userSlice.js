import { createSlice } from "@reduxjs/toolkit";
import { loadAdminDatabase } from "../adminDatabaseApi";

const initialState = {
  users: [
    { id: 1, name: "Asha R", role: "patient", status: "active" },
    { id: 2, name: "Ravi K", role: "patient", status: "blocked" },
    { id: 3, name: "Priya S", role: "hospital_admin", status: "active" },
    { id: 4, name: "Sameer T", role: "patient", status: "active" },
  ],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    blockUser: (state, action) => {
      const user = state.users.find((item) => item.id === action.payload);

      if (user) {
        user.status = "blocked";
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadAdminDatabase.fulfilled, (state, action) => {
      if (action.payload?.users) {
        state.users = action.payload.users;
      }
    });
  },
});

export const { setUsers, blockUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;