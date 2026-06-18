import "../../Styles/Hospital.css";
import { useLanguage } from "../../context/LanguageContext";

export default function Queue() {
  const { t } = useLanguage();

  const queueItems = [
    { token: "#45", status: t("completed") },
    { token: "#46", status: t("beingServed"), active: true },
    { token: "#47" },
    { token: "#48" },
    { token: "#49" },
    { token: "#50" },
    { token: "#52", status: t("you"), current: true },
  ];

  return (
    <main className="page-shell queue-shell">
      <section className="queue-card">
        <div className="queue-card-header">
          <span className="queue-eyebrow">{t("liveQueueTitle")}</span>
          <h1>{t("yourToken")} <strong>#52</strong></h1>
          <p>{t("queueMonitorCopy")}</p>
        </div>

        <div className="queue-summary-grid">
          <div className="queue-summary-pill">
            <span>{t("currentToken")}</span>
            <strong>#45</strong>
          </div>
          <div className="queue-summary-pill queue-summary-pill-accent">
            <span>{t("patientsAhead")}</span>
            <strong>7</strong>
          </div>
        </div>

        <div className="queue-wait-row">
          <span>{t("estimatedWaitTime")}</span>
          <strong>32 mins</strong>
        </div>

        <div className="queue-progress-area">
          <div className="queue-progress-title">{t("queueProgress")}</div>

          <div className="queue-progress-list">
            {queueItems.map((item) => (
              <div
                key={item.token}
                className={
                  item.current
                    ? "queue-progress-item queue-progress-item-current"
                    : item.active
                      ? "queue-progress-item queue-progress-item-active"
                      : "queue-progress-item"
                }
              >
                <span className="queue-token">{item.token}</span>
                <span className="queue-dot" />
                <div className="queue-progress-copy">
                  <strong>{item.status ?? ""}</strong>
                  <span>{item.current ? t("you") : item.active ? t("beingServed") : ""}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}