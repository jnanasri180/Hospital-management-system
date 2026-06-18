import { useNavigate } from "react-router-dom";
import "../../Styles/Auth.css"; // Correct path based on image_a2e9e5.png
import SOSButton from "../../components/SOSButton";
import { useLanguage } from "../../context/LanguageContext";

export default function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="auth-container">
      <SOSButton />
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">💚 {t("appName")}</div>
          <h2>{t("registerTitle")}</h2>
          <p>{t("registerSubtitle")}</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label htmlFor="fullname">{t("fullName")}</label>
            <input type="text" id="fullname" required />
          </div>

          <div className="input-group">
            <label htmlFor="email">{t("email")}</label>
            <input type="email" id="email" required />
          </div>

          <div className="input-group">
            <label htmlFor="password">{t("password")}</label>
            <input type="password" id="password" required />
          </div>

          <button type="submit" className="auth-btn" onClick={() => navigate("/login")}>
            {t("createAccount")}
          </button>
        </form>

        <p className="auth-footer">
          {t("registerSignin")} {" "}
          <span onClick={() => navigate("/login")}>{t("signIn")}</span>
        </p>
      </div>
    </div>
  );
}


