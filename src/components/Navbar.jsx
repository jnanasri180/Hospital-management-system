export default function Navbar({ title, subtitle, children }) {
  return (
    <header className="dashboard-header">
      <div className="header-title-zone">
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {children ? <div className="header-profile-zone">{children}</div> : null}
    </header>
  );
}