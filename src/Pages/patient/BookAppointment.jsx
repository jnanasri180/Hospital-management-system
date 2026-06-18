import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../Styles/Patient.css";

export default function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedHospital = location.state?.hospital;
  const [appointment] = useState(() => {
    const hospitalId = String(selectedHospital?.id ?? 1).padStart(3, "0");
    const seed = Date.now();

    return {
      doctorName: selectedHospital?.doctorName ?? "Dr. Meera Sharma",
      patientId: `PT-${hospitalId}-${String(seed % 10000).padStart(4, "0")}`,
      tokenNumber: `TK-${hospitalId}-${String(Math.floor(seed / 37) % 1000).padStart(3, "0")}`,
      estimatedTime: selectedHospital?.estimatedTime ?? "12 min",
      hospitalName: selectedHospital?.name ?? "Selected Hospital",
      hospitalLocation: selectedHospital?.location ?? "Hospital location not provided",
      distance: selectedHospital?.distance ?? "Nearby",
    };
  });

  return (
    <main className="page-shell">
      <section className="page-hero-card">
        <span className="page-eyebrow">Patient</span>
        <h1>Book Appointment</h1>
        <p>
          {selectedHospital
            ? `Your selected hospital details are ready below for ${appointment.hospitalName}.`
            : "Choose a hospital, specialty, and time slot that matches your care needs."}
        </p>
      </section>

      <section className="page-grid two-column">
        <div className="content-card">
          <h3>Appointment Details</h3>
          <div className="appointment-details-grid">
            <div>
              <span className="detail-label">Hospital</span>
              <strong>{appointment.hospitalName}</strong>
              <p>{appointment.hospitalLocation}</p>
            </div>

            <div>
              <span className="detail-label">Doctor</span>
              <strong>{appointment.doctorName}</strong>
            </div>

            <div>
              <span className="detail-label">Patient ID</span>
              <strong>{appointment.patientId}</strong>
            </div>

            <div>
              <span className="detail-label">Token Number</span>
              <strong>{appointment.tokenNumber}</strong>
            </div>

            <div>
              <span className="detail-label">Estimated Time</span>
              <strong>{appointment.estimatedTime}</strong>
            </div>
          </div>
        </div>
        <div className="content-card accent-card">
          <h3>Next Step</h3>
          <p>Use this selection to confirm the doctor, token, and expected waiting time.</p>
          <button className="auth-btn" type="button" onClick={() => navigate("/patient")}>Back to Dashboard</button>
        </div>
      </section>
    </main>
  );
}