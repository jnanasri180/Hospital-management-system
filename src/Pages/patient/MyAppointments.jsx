import "../../Styles/Patient.css";
import { useLanguage } from "../../context/LanguageContext";

export default function MyAppointments() {
  const { t } = useLanguage();

  const appointments = [
    { title: "General Medicine", time: "Today, 10:30 AM", status: "Confirmed" },
    { title: "Cardiology", time: "Tomorrow, 2:00 PM", status: "Pending" },
  ];

  return (
    <main className="page-shell">
      <section className="page-hero-card">
        <span className="page-eyebrow">{t("patient")}</span>
        <h1>{t("myAppointments")}</h1>
        <p>Track your upcoming and completed visits in one place.</p>
      </section>

      <section className="stack-list">
        {appointments.map((appointment) => (
          <article key={appointment.title} className="content-card list-row-card">
            <div>
              <h3>{appointment.title}</h3>
              <p>{appointment.time}</p>
            </div>
            <span className="status-pill">{appointment.status}</span>
          </article>
        ))}
      </section>
    </main>
  );
}