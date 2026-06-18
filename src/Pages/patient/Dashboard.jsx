import { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSymptomText } from "../../store/Symptomslice";
import Sidebar from "../../Components/Sidebar";
import EmergencySOS from "../../Components/EmergencySOS";
import useGeolocation from "../../hooks/useGeolocation";
import { useLanguage } from "../../context/LanguageContext";
import {
  Mic,
  MapPin,
  Bell,
  BrainCircuit,
  Navigation,
  Sparkles,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

import "../../Styles/Dashboard.css";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { location, geoError } = useGeolocation();
  const { t } = useLanguage();

  const {
    symptomText,
    aiAnalysis,
    loading,
    error,
  } = useSelector((state) => state.dashboard);

  const [hospitalCatalog] = useState([
    {
      id: 1,
      name: "City Care Hospital",
      loc: "Governorpet, Vijayawada",
      lat: 16.5193,
      lng: 80.6186,
      wait: "12 min",
    },
    {
      id: 2,
      name: "Apollo Emergency Center",
      loc: "Benz Circle, Vijayawada",
      lat: 16.5062,
      lng: 80.6514,
      wait: "8 min",
    },
    {
      id: 3,
      name: "Sunrise Multi Speciality",
      loc: "Moghalrajpuram, Vijayawada",
      lat: 16.5009,
      lng: 80.6394,
      wait: "18 min",
    },
    {
      id: 4,
      name: "NRI General Hospital",
      loc: "Patamata, Vijayawada",
      lat: 16.4932,
      lng: 80.6763,
      wait: "15 min",
    },
  ]);

  const nearbyHospitals = useMemo(() => {
    if (!location) {
      return hospitalCatalog.map((hospital) => ({
        ...hospital,
        dist: "Location needed for ranking",
      }));
    }

    const toDistance = (hospital) => {
      const latDelta = location.lat - hospital.lat;
      const lonDelta = location.lon - hospital.lng;

      return Math.sqrt(latDelta * latDelta + lonDelta * lonDelta);
    };

    return [...hospitalCatalog]
      .map((hospital) => ({
        ...hospital,
        distanceScore: toDistance(hospital),
      }))
      .sort((a, b) => a.distanceScore - b.distanceScore)
      .map((hospital) => ({
        ...hospital,
        dist: `${(hospital.distanceScore * 111).toFixed(1)} km away`,
      }));
  }, [hospitalCatalog, location]);

  const locationLabel = location
    ? `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`
    : "Detecting current location...";

  const locationStatus = geoError
    ? `Location access blocked: ${geoError}`
    : location
      ? "Current location detected"
      : "Waiting for browser location permission";

  const handleSymptomSubmit = (e) => {
    e.preventDefault();

    if (!symptomText.trim()) {
      alert("Please enter symptoms");
      return;
    }

    alert(`Symptoms Submitted: ${symptomText}`);
  };

  return (
    <div className="dashboard-container">
      <Sidebar
        activePath="/patient"
        brandTitle={t("appName")}
        brandSubtitle={t("patient")}
        footerTitle={t("fastTriage")}
        footerCopy={t("triageCopy")}
        items={[
          { label: t("dashboard"), to: "/patient", icon: <Stethoscope size={16} /> },
          { label: t("bookAppointment"), to: "/patient/book", icon: <Sparkles size={16} /> },
          { label: t("myAppointments"), to: "/patient/appointments", icon: <Bell size={16} /> },
          { label: t("emergency"), to: "/emergency", icon: <MapPin size={16} /> },
        ]}
      />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-title-zone">
            <h1>{t("welcomeBack")}</h1>
            <p>{t("dashboardLead")}</p>
          </div>

          <div className="header-profile-zone">
            <div className="location-pill">
              <MapPin size={14} />
              {locationLabel}
            </div>

            <div className="bell-icon-wrapper">
              <Bell size={18} />
            </div>

            <div className="avatar-fallback"></div>
          </div>
        </header>

        <div className="location-banner">
          <div>
            <strong>{locationStatus}</strong>
            <p>We use your live location to sort nearby hospitals first.</p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="redux-error-banner">
            <strong>Error:</strong> {error}
          </div>
        )}

        <section className="split-input-grid">
          <form onSubmit={handleSymptomSubmit} className="symptom-form-card">
            <h3>{t("describeSymptoms")}</h3>
            <p className="card-helper-text">{t("symptomCopy")}</p>

            <div className="input-relative-container">
              <input
                type="text"
                className="symptom-search-input"
                placeholder="Example: Fever, headache, cough..."
                value={symptomText}
                onChange={(e) =>
                  dispatch(setSymptomText(e.target.value))
                }
              />

              <Mic size={18} />
            </div>

            <div className="form-action-row">
              <button type="submit" className="submit-analysis-btn" disabled={loading}>
                {t("analyzeSymptoms")}
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <div className="ai-analysis-card">
            <div className="ai-card-title">
              <BrainCircuit size={18} />
              {t("aiHeading")}
            </div>

            <span className="ai-card-label">{t("suggestedDepartment")}</span>

            <h3 className="ai-parsed-department">{aiAnalysis.department}</h3>
            <p className="ai-card-supporting-copy">
              This section will later connect directly to your backend analysis endpoint.
            </p>

            <div className="metric-row">
              <span>{t("confidence")}</span>
              <span>{aiAnalysis.confidence}%</span>
            </div>

            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${aiAnalysis.confidence}%`,
                }}
              ></div>
            </div>

            <div className="metric-row">
              <span>{t("severity")}</span>
              <span>{aiAnalysis.severity}</span>
            </div>
          </div>
        </section>

        <section>
          <div className="recommendations-header-row">
            <div>
              <h3>{t("recommendedHospitals")}</h3>
              <p>{t("recommendedCopy")}</p>
            </div>

            <span className="map-view-link">
              {t("viewOnMap")} <Navigation size={12} />
            </span>
          </div>

          {nearbyHospitals.length === 0 ? (
            <div className="empty-state-placeholder">
              {t("noHospitals")}
              <br />
              {t("noHospitalsHint")}
            </div>
          ) : (
            <div className="hospitals-cards-grid">
              {nearbyHospitals.map((hospital) => (
                <div key={hospital.id} className="hospital-card">
                  <div className="hospital-card-map-mock"></div>

                  <div className="hospital-card-info">
                    <h4>{hospital.name}</h4>

                    <p>{hospital.loc}</p>

                    <div className="hospital-metrics-badges">
                      <span>⏱️ {hospital.wait}</span>
                      <span>📍 {hospital.dist}</span>
                    </div>

                    <button
                      type="button"
                      className="hospital-card-action-btn"
                      onClick={() =>
                        navigate("/patient/book", {
                          state: {
                            hospital: {
                              id: hospital.id,
                              name: hospital.name,
                              location: hospital.loc,
                              estimatedTime: hospital.wait,
                              distance: hospital.dist,
                              doctorName: [
                                "Dr. Ananya Rao",
                                "Dr. Kiran Kumar",
                                "Dr. Meera Sharma",
                                "Dr. Sai Prasad",
                              ][(hospital.id - 1) % 4],
                            },
                          },
                        })
                      }
                    >
                      Book Appointment
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <EmergencySOS />
    </div>
  );
}