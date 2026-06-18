import { Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./Pages/auth/Login";
import Register from "./Pages/auth/Register";
import Language from "./Pages/auth/Language";
import RoleSelect from "./Pages/auth/RoleSelect";

// Dashboards
import Dashboard from "./Pages/patient/Dashboard";
import BookAppointment from "./Pages/patient/BookAppointment";
import MyAppointments from "./Pages/patient/MyAppointments";
import HospitalDashboard from "./Pages/hospital/Dashboard";
import Queue from "./Pages/hospital/Queue";
import Doctors from "./Pages/hospital/Doctors";
import AdminDashboard from "./Pages/admin/Dashboard";
import Analytics from "./Pages/admin/Analytics";
import EmergencySOS from "./Pages/Emergency/EmergencySOS";

function App() {
  return (
    <>
    <Routes>
      {/* Default Route */}
      <Route path="/" element={<Login />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Language Selection */}
      <Route path="/language" element={<Language />} />

      {/* Role Selection */}
      <Route path="/role" element={<RoleSelect />} />

      {/* Patient Dashboard */}
      <Route path="/patient" element={<Dashboard />} />
      <Route path="/patient/book" element={<BookAppointment />} />
      <Route path="/patient/appointments" element={<MyAppointments />} />

      {/* Hospital Dashboard */}
      <Route path="/hospital" element={<HospitalDashboard />} />
      <Route path="/hospital/queue" element={<Queue />} />
      <Route path="/hospital/doctors" element={<Doctors />} />

      {/* Admin Dashboard */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/analytics" element={<Analytics />} />

      {/* Temporary Dashboard Route */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Emergency Flow */}
      <Route path="/emergency" element={<EmergencySOS />} />
    
    </Routes>
    </>
     
    
  );
}

export default App;