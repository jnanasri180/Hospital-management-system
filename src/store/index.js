import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "./Symptomslice";
import hospitalReducer from "./slices/hospitalSlice";
import doctorReducer from "./slices/doctorSlice";
import userReducer from "./slices/userSlice";
import sosReducer from "./slices/sosSlice";
import patientReducer from "./slices/patientSlice";

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    hospital: hospitalReducer,
    doctor: doctorReducer,
    user: userReducer,
    sos: sosReducer,
    patient: patientReducer,
  },
});