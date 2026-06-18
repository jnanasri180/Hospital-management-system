import { createSlice } from "@reduxjs/toolkit";
import { loadAdminDatabase } from "../adminDatabaseApi";

const initialState = {
  hospitals: [
    {
      id: 1,
      name: "City Care Hospital",
      location: "Governorpet, Vijayawada",
      status: "Active",
      verified: true,
      doctors: [
        {
          id: 101,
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
          name: "Dr. Kiran Kumar",
          department: "General Medicine",
          specialization: "Internal Medicine",
          shift: "Evening",
          onCall: false,
          credentials: "CERT-GM-2109",
          experience: 9,
          rating: 4.6,
        },
      ],
    },
    {
      id: 2,
      name: "Apollo Emergency Center",
      location: "Benz Circle, Vijayawada",
      status: "Pending",
      verified: false,
      doctors: [
        {
          id: 103,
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
    },
    {
      id: 3,
      name: "Sunrise Multi Speciality",
      location: "Moghalrajpuram, Vijayawada",
      status: "Active",
      verified: true,
      doctors: [],
    },
  ],
};

const hospitalSlice = createSlice({
  name: "hospital",
  initialState,
  reducers: {
    addHospital: (state, action) => {
      state.hospitals.push({
        id: Date.now(),
        ...action.payload,
        doctors: action.payload.doctors ?? [],
      });
    },
    deleteHospital: (state, action) => {
      state.hospitals = state.hospitals.filter((hospital) => hospital.id !== action.payload);
    },
    updateHospital: (state, action) => {
      const { id, data } = action.payload;
      const hospital = state.hospitals.find((item) => item.id === id);

      if (hospital) {
        Object.assign(hospital, data);
      }
    },
    verifyHospital: (state, action) => {
      const hospital = state.hospitals.find((item) => item.id === action.payload);

      if (hospital) {
        hospital.verified = !hospital.verified;
      }
    },
    addDoctorToHospital: (state, action) => {
      const { hospitalId, doctor } = action.payload;
      const hospital = state.hospitals.find((item) => item.id === hospitalId);

      if (hospital) {
        hospital.doctors.push({ id: Date.now(), ...doctor });
      }
    },
    updateDoctorInHospital: (state, action) => {
      const { hospitalId, doctorId, data } = action.payload;
      const hospital = state.hospitals.find((item) => item.id === hospitalId);

      if (!hospital) {
        return;
      }

      const doctor = hospital.doctors.find((item) => item.id === doctorId);

      if (doctor) {
        Object.assign(doctor, data);
      }
    },
    deleteDoctorFromHospital: (state, action) => {
      const { hospitalId, doctorId } = action.payload;
      const hospital = state.hospitals.find((item) => item.id === hospitalId);

      if (hospital) {
        hospital.doctors = hospital.doctors.filter((doctor) => doctor.id !== doctorId);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadAdminDatabase.fulfilled, (state, action) => {
      if (action.payload?.hospitals) {
        state.hospitals = action.payload.hospitals;
      }
    });
  },
});

export const {
  addHospital,
  deleteHospital,
  updateHospital,
  verifyHospital,
  addDoctorToHospital,
  updateDoctorInHospital,
  deleteDoctorFromHospital,
} = hospitalSlice.actions;

export default hospitalSlice.reducer;