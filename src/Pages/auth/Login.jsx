import { useNavigate } from "react-router-dom";
import "../../Styles/Auth.css"; 
import SOSButton from "../../components/SOSButton";
import { useLanguage } from "../../context/LanguageContext";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="auth-container">
      <SOSButton />
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">💚 {t("appName")}</div>
          <h2>{t("loginTitle")}</h2>
          <p>{t("loginSubtitle")}</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label htmlFor="email">{t("email")}</label>
            <input type="email" id="email" required />
          </div>

          <div className="input-group">
            <div className="label-row">
              <label htmlFor="password">{t("password")}</label>
              <span className="forgot-pass">{t("forgot")}</span>
            </div>
            <input type="password" id="password" required />
          </div>

          <button type="submit" className="auth-btn" onClick={() => navigate("/language")}>
            {t("continue")}
          </button>
        </form>

        <p className="auth-footer">
          {t("registerPrompt")} {" "}
          <span onClick={() => navigate("/register")}>{t("registerLink")}</span>
        </p>
      </div>
    </div>
  );
}