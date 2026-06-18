import { createSlice } from "@reduxjs/toolkit";
import { loadAdminDatabase } from "../adminDatabaseApi";

const initialState = {
  doctors: [
    {
      id: 101,
      hospitalId: 1,
      name: "Dr. Ananya Rao",
      department: "Cardiology",
      specialization: "Interventional Cardiology",
      shift: "Morning",
      onCall: true,
      credentials: "LICENSE-CRD-4421",
      experience: 12,
      rating: 4.9,
    },
    {
      id: 102,
      hospitalId: 1,
      name: "Dr. Kiran Kumar",
      department: "General Medicine",
      specialization: "Internal Medicine",
      shift: "Evening",
      onCall: false,
      credentials: "CERT-GM-2109",
      experience: 9,
      rating: 4.6,
    },
    {
      id: 103,
      hospitalId: 2,
      name: "Dr. Meera Sharma",
      department: "Orthopedics",
      specialization: "Joint Reconstruction",
      shift: "Night",
      onCall: true,
      credentials: "PENDING-UPLOAD",
      experience: 15,
      rating: 4.8,
    },
  ],
};

const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {
    addDoctor: (state, action) => {
      state.doctors.push({ id: Date.now(), ...action.payload });
    },
    deleteDoctor: (state, action) => {
      state.doctors = state.doctors.filter((doctor) => doctor.id !== action.payload);
    },
    updateDoctor: (state, action) => {
      const { id, data } = action.payload;
      const doctor = state.doctors.find((item) => item.id === id);

      if (doctor) {
        Object.assign(doctor, data);
      }
    },
    toggleDoctorOnCall: (state, action) => {
      const doctor = state.doctors.find((item) => item.id === action.payload);

      if (doctor) {
        doctor.onCall = !doctor.onCall;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadAdminDatabase.fulfilled, (state, action) => {
      if (action.payload?.doctors) {
        state.doctors = action.payload.doctors;
      }
    });
  },
});

export const { addDoctor, deleteDoctor, updateDoctor, toggleDoctorOnCall } = doctorSlice.actions;
export default doctorSlice.reducer;