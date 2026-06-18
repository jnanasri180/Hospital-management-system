import Sidebar from "../../Components/Sidebar";
import Navbar from "../../Components/Navbar";
import { useLanguage } from "../../context/LanguageContext";
import "../../Styles/Hospital.css";

export default function HospitalDashboard() {
  const { t } = useLanguage();

  return (
    <div className="dashboard-container">
      <Sidebar
        activePath="/hospital"
        brandTitle={t("appName")}
        brandSubtitle={t("hospital")}
        items={[
          { label: t("dashboard"), to: "/hospital", icon: "▣" },
          { label: t("queueMonitorTitle"), to: "/hospital/queue", icon: "⌛" },
          { label: t("doctorsHeading"), to: "/hospital/doctors", icon: "✚" },
        ]}
      />

      <main className="dashboard-main">
        <Navbar title={t("hospitalDashboard")} subtitle={t("hospitalSubtitle")} />

        <section className="page-grid three-column">
          <div className="stat-card">{t("activePatients")}<br /><strong>128</strong></div>
          <div className="stat-card">{t("averageQueue")}<br /><strong>18 min</strong></div>
          <div className="stat-card">{t("openSlots")}<br /><strong>14</strong></div>
        </section>
      </main>
    </div>
  );
}