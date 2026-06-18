import { createAsyncThunk } from "@reduxjs/toolkit";

export const loadAdminDatabase = createAsyncThunk("adminDatabase/load", async () => {
  const response = await fetch("/api/admin-database.json");

  if (!response.ok) {
    throw new Error("Failed to load admin database");
  }

  return response.json();
});