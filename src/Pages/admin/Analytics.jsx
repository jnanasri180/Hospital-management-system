import { useLocation } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Navbar from "../../Components/Navbar";
import { useLanguage } from "../../context/LanguageContext";
import { BarChart3 } from "lucide-react";
import "../../Styles/Admin.css";

export default function AdminAnalytics() {
  const { t } = useLanguage();
  const location = useLocation();
  const analyticsBars = [
    { label: t("overviewLabelHospitals"), value: 84 },
    { label: t("overviewLabelDoctors"), value: 72 },
    { label: t("overviewLabelUsers"), value: 63 },
    { label: t("overviewLabelSos"), value: 49 },
    { label: t("verifiedRecord"), value: 91 },
  ];

  return (
    <div className="dashboard-container">
      <Sidebar
        activePath={`${location.pathname}${location.hash || ""}`}
        brandTitle={t("appName")}
        brandSubtitle={t("admin")}
        footerTitle={t("adminControlCenter")}
        footerCopy={t("adminControlCenterCopy")}
        items={[
          { label: t("dashboard"), to: "/admin", icon: "▣" },
          { label: t("analyticsCard"), to: "/admin/analytics", icon: <BarChart3 size={16} /> },
        ]}
      />

      <main className="dashboard-main">
        <Navbar title={t("adminDashboard")} subtitle={t("analytics")} />

        <section className="admin-analytics-panel">
          <div className="admin-analytics-panel-header">
            <div>
              <span className="admin-section-eyebrow">{t("analyticsWorkspace")}</span>
              <h2>{t("manageAnalyticsTitle")}</h2>
              <p>{t("analyticsWorkspaceCopy")}</p>
            </div>
            <div className="admin-analytics-highlights">
              {analyticsBars.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-analytics-grid">
            <article className="admin-analytics-card content-card">
              <div className="admin-analytics-chart-header">
                <div>
                  <span className="admin-section-eyebrow">{t("reportingSurface")}</span>
                  <h3>{t("analyticsCard")}</h3>
                </div>
                <span className="admin-analytics-badge">Live view</span>
              </div>

              <div className="admin-bar-chart">
                {analyticsBars.map((bar) => (
                  <div key={bar.label} className="admin-bar-column">
                    <div className="admin-bar-track">
                      <div className="admin-bar-fill" style={{ height: `${bar.value}%` }} />
                    </div>
                    <span className="admin-bar-value">{bar.value}%</span>
                    <span className="admin-bar-label">{bar.label}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="admin-analytics-card content-card">
              <div className="admin-analytics-chart-header">
                <div>
                  <span className="admin-section-eyebrow">{t("reportingSurface")}</span>
                  <h3>{t("reportingCopy")}</h3>
                </div>
              </div>

              <div className="admin-analytics-summary-list">
                <div><span>{t("dashboard")}</span><strong>Hospitals and verifications</strong></div>
                <div><span>{t("emergency")}</span><strong>Emergency routing</strong></div>
                <div><span>{t("analytics")}</span><strong>Review underperforming routes</strong></div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
