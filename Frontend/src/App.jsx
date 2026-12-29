import { useState } from "react";
import Sidebar from "./components/Sidebar";

import {
  Dashboard,
  HargaNasional,
  HargaProvinsi,
  PerbandinganHarga,
  AnalisisPerubahan,
} from "./pages/Pages";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pages = {
    Dashboard: <Dashboard />,
    "Harga Nasional": <HargaNasional />,
    "Harga Provinsi": <HargaProvinsi />,
    "Perbandingan Harga": <PerbandinganHarga />,
    "Analisis Perubahan": <AnalisisPerubahan />,
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-heading">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi"
            >
              ☰
            </button>

            <div>
              <p className="breadcrumb">
                OVERVIEW / {activePage.toUpperCase()}
              </p>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <span className="date-label">Historical Data</span>
            <div className="profile">H</div>
          </div>
        </header>

        <section className="page-content">{pages[activePage]}</section>

        <footer className="content-footer">
          <span>HARGA. — Food Price Analytics</span>
          <span>Historical Data 2021–2026</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
