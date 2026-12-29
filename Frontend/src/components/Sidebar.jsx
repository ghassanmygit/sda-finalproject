import { useState } from "react";

const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Harga Nasional", icon: "▤" },
  { name: "Harga Provinsi", icon: "◎" },
  { name: "Perbandingan Harga", icon: "⇄" },
  { name: "Analisis Perubahan", icon: "↗" },
];

export default function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  onClose,
}) {
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Tutup menu"
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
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
              onClick={() => {
                setActivePage(item.name);
                onClose();
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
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
    </>
  );
}
