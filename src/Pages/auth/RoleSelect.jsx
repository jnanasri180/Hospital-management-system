import { useNavigate } from "react-router-dom";
import SOSButton from "../../components/SOSButton";
import { useLanguage } from "../../context/LanguageContext";

export default function RoleSelect() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="auth-container">
      <SOSButton />
      <div className="auth-card">
        <h2>{t("selectRole")}</h2>

        <button
          className="auth-btn"
          onClick={() => navigate("/patient")}
        >
          {t("patient")}
        </button>

        <button
          className="auth-btn"
          onClick={() => navigate("/hospital")}
        >
          {t("hospital")}
        </button>

        <button
          className="auth-btn"
          onClick={() => navigate("/admin")}
        >
          {t("admin")}
        </button>
      </div>
    </div>
  );
}