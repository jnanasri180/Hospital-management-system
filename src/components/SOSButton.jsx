import { useNavigate } from "react-router-dom";

export default function SOSButton() {
  const navigate = useNavigate();

  return (
    <button
      className="sos-btn"
      type="button"
      aria-label="Emergency SOS"
      onClick={() => navigate("/emergency")}
    >
      🚨 SOS
    </button>
  );
}