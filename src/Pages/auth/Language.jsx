import { useNavigate } from "react-router-dom";
import "../../Styles/Language.css"; 
import SOSButton from "../../components/SOSButton";
import { useLanguage } from "../../context/LanguageContext";
export default function Language() {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();

  
  const languages = [
    { code: "en", name: "English", native: "English" },
    { code: "te", name: "Telugu", native: "తెలుగు" },
    { code: "hi", name: "Hindi", native: "हिन्दी" }
  ];

  return (
    <div className="auth-container">
      <SOSButton />
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">💚 {t("appName")}</div>
          <h2>{t("selectLanguage")}</h2>
          <p>{t("selectLanguageCopy")}</p>
        </div>

        <div className="language-grid">
          {languages.map((lang) => (
            <button 
              key={lang.code} 
              type="button"
              className={language === lang.code ? "lang-option-card active" : "lang-option-card"}
              onClick={() => {
                setLanguage(lang.code);
                navigate("/role");
              }}
            >
              <div className="lang-name">{lang.name}</div>
              <div className="lang-native">{lang.native}</div>
            </button>
          ))}
        </div>

        <button 
  className="auth-btn secondary-btn" 
  onClick={() => navigate("/role")}
  style={{ marginTop: "24px", backgroundColor: "#64748b" }}
>
  {t("skipForNow")}
</button>
      </div>
    </div>
  );
}