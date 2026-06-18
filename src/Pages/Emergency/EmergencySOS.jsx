import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ShieldCheck, ArrowRight, Home } from "lucide-react";
import "../../Styles/Emergency.css";

let sosSequence = 1000;

function nextSosToken() {
  sosSequence += 1;
  return `SOS-${sosSequence}`;
}

export default function EmergencySOS() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [assignedHospital, setAssignedHospital] = useState(null);

  
  const [coordinates, setCoordinates] = useState({
    latitude: null,
    longitude: null,
    address: "" // Storing the formatted string from Google
  });

  const criticalIssues = [
    { id: "cardiac", text: "Cardiac Arrest / Severe Chest Pain", icon: "❤️" },
    { id: "accident", text: "Road Accident / Trauma", icon: "🚑" },
    { id: "breathing", text: "Severe Respiratory Distress", icon: "🫁" },
    { id: "unconscious", text: "Unconscious / Non-Responsive", icon: "🧠" }
  ];

  // 🗺️ This function gets triggered when your Google API maps script resolves the location
  const handleGoogleLocationResolved = (googleLat, googleLng, formattedAddress) => {
    setLoading(true);
    try {
      setCoordinates({
        latitude: googleLat,
        longitude: googleLng,
        address: formattedAddress || "Location via Google API"
      });
      setStep(2); 
    } catch {
      setError("Error parsing Google Maps location details.");
    } finally {
      setLoading(false);
    }
  };


  const handleIncidentSelect = async (issue) => {
    setLoading(true);
    
    try {
      // 🔌 YOUR BACKEND PLUG:
      // Send the clean Google API coordinates straight to your server
      // const response = await fetch("http://localhost:5000/api/emergency/sos", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     latitude: coordinates.latitude,
      //     longitude: coordinates.longitude,
      //     emergencyType: issue.id
      //   })
      // });
      // const data = await response.json();
      // setAssignedHospital(data);

      setAssignedHospital({
        name: "Osmania General Hospital",
        address: "Afzalgunj, Hyderabad",
        distance: "4.2 km away",
        queuePosition: 1,
        sosToken: nextSosToken(),
        emergencyType: issue.id,
      });
      setStep(3);
    } catch {
      setError("Failed to dispatch coordinates to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="emergency-flow-viewport" style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#0f172a", padding: "20px" }}>
      <div className="emergency-card" style={{ width: "100%", maxWidth: "480px", backgroundColor: "#1e293b", padding: "30px", borderRadius: "16px", border: "2px solid #ef4444", color: "#fff" }}>
        
        {error && <div style={{ backgroundColor: "rgba(239,68,68,0.2)", padding: "12px", borderRadius: "8px", color: "#fca5a5", marginBottom: "16px" }}>⚠️ {error}</div>}

        {/* STEP 1: GOOGLE API TRIGGER INTERFACE */}
        {step === 1 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ backgroundColor: "rgba(239,68,68,0.1)", width: "70px", height: "70px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto" }}>
              <MapPin size={36} color="#ef4444" />
            </div>
            <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>Google Location Link</h2>
            <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "24px" }}>
              Click below to simulate Google API pinpointing your location coordinates.
            </p>
            
            {/* Click event mimics your Google Map search/autocompletion finishing successfully */}
            <button 
              disabled={loading}
              onClick={() => handleGoogleLocationResolved(17.3601, 78.4744, "Afzalgunj, Hyderabad")}
              style={{ width: "100%", padding: "14px", backgroundColor: "#ef4444", border: "none", borderRadius: "8px", color: "#fff", fontWeight: "700", cursor: "pointer" }}
            >
              {loading ? "Locating..." : "Simulate Google API Success"}
            </button>
          </div>
        )}

        {/* STEP 2: CATEGORY CHOICE */}
        {step === 2 && (
          <div>
            <span style={{ color: "#10b981", fontSize: "11px", fontWeight: "700", display: "block", marginBottom: "4px" }}>✓ GOOGLE MAPS LOCATION LOCKED</span>
            <span style={{ color: "#94a3b8", fontSize: "12px", display: "block", marginBottom: "16px" }}>📍 {coordinates.address}</span>
            <h2 style={{ fontSize: "22px", marginBottom: "8px" }}>Select Emergency Category</h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {criticalIssues.map(issue => (
                <button 
                  key={issue.id}
                  onClick={() => handleIncidentSelect(issue)}
                  style={{ display: "flex", alignItems: "center", width: "100%", padding: "14px 20px", backgroundColor: "#334155", border: "1px solid #475569", borderRadius: "10px", color: "#fff", cursor: "pointer" }}
                >
                  <span style={{ marginRight: "12px" }}>{issue.icon}</span>
                  <span style={{ flex: 1, fontWeight: "600", fontSize: "14px" }}>{issue.text}</span>
                  <ArrowRight size={16} color="#ef4444" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS BLOCK */}
        {step === 3 && assignedHospital && (
          <div style={{ textAlign: "center" }}>
            <div style={{ backgroundColor: "rgba(16,185,129,0.1)", width: "70px", height: "70px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto" }}>
              <ShieldCheck size={36} color="#10b981" />
            </div>
            <h2>Hospital Alerted</h2>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>Token: <strong>{assignedHospital.sosToken}</strong></p>
            
            <div style={{ backgroundColor: "#0f172a", padding: "16px", borderRadius: "10px", textAlign: "left", margin: "20px 0" }}>
              <h4 style={{ margin: "0 0 4px 0", color: "#fff" }}>{assignedHospital.name}</h4>
              <p style={{ margin: "0", color: "#64748b", fontSize: "12px" }}>{assignedHospital.address}</p>
            </div>
            <button onClick={() => navigate("/login")} style={{ width: "100%", padding: "12px", backgroundColor: "#334155", border: "none", borderRadius: "8px", color: "#fff", cursor: "pointer" }}>
              <Home size={16} /> Exit to Login
            </button>
          </div>
        )}

      </div>
    </div>
  );
}