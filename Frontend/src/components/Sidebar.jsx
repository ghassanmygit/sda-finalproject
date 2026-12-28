const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Harga Nasional", icon: "▤" },
  { name: "Harga Provinsi", icon: "◎" },
  { name: "Perbandingan Harga", icon: "⇄" },
  { name: "Analisis Perubahan", icon: "↗" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">H</div>
        <div>
          <h2>
            HARGA<span>.</span>
          </h2>
          <p>Food Price Analytics</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="section-label">MENU UTAMA</p>

        {navigation.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${activePage === item.name ? "active" : ""}`}
            onClick={() => setActivePage(item.name)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="status-indicator" />
        <div>
          <p>Data Historis</p>
          <span>2021 — 2026</span>
        </div>
      </div>
    </aside>
  );
}
