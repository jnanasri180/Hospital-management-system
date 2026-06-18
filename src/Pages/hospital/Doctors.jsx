import "../../Styles/Hospital.css";
import { useLanguage } from "../../context/LanguageContext";

export default function Doctors() {
  const { t } = useLanguage();

  return (
    <main className="page-shell">
      <section className="page-hero-card">
        <span className="page-eyebrow">{t("hospital")}</span>
        <h1>{t("doctorsHeading")}</h1>
        <p>{t("doctorManagement")}</p>
      </section>

      <section className="page-grid two-column">
        <div className="content-card"><h3>{t("doctorA")}</h3><p>{t("departmentA")}</p></div>
        <div className="content-card"><h3>{t("doctorB")}</h3><p>{t("departmentB")}</p></div>
      </section>
    </main>
  );
}