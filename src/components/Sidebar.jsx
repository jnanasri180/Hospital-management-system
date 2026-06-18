import { Link } from "react-router-dom";
import { FaHeartbeat } from "react-icons/fa";

export default function Sidebar({
  brandTitle = "Care Bridge",
  brandSubtitle = "Healthcare portal",
  items = [],
  activePath = "",
  footerTitle,
  footerCopy,
}) {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-logo-zone">
        <div className="sidebar-logo-icon">
          <FaHeartbeat size={18} />
        </div>
        <div>
          <h4 className="sidebar-logo-text">{brandTitle}</h4>
          <p className="sidebar-logo-subtext">{brandSubtitle}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => {
          const isActive = item.to === activePath;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={isActive ? "nav-item-active" : "nav-item"}
            >
              {item.icon}
              <span>{item.label ?? item.labelKey ?? ""}</span>
            </Link>
          );
        })}
      </nav>

      {footerTitle ? (
        <div className="sidebar-footer-card">
          <span className="sidebar-footer-eyebrow">{footerTitle}</span>
          <p>{footerCopy}</p>
        </div>
      ) : null}
    </aside>
  );
}