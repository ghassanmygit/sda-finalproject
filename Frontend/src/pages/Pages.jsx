import { useMemo, useState } from "react";

// ==========================================
// DATA CONTOH
// ==========================================

const dataNasional = [
  { month: "Januari 2025", commodity: "Beras", price: 14500 },
  { month: "Februari 2025", commodity: "Beras", price: 14800 },
  { month: "Maret 2025", commodity: "Beras", price: 15000 },
  { month: "Januari 2025", commodity: "Gula Pasir", price: 17500 },
  { month: "Februari 2025", commodity: "Gula Pasir", price: 17800 },
  { month: "Maret 2025", commodity: "Gula Pasir", price: 17600 },
  { month: "Januari 2025", commodity: "Minyak Goreng", price: 18000 },
  { month: "Februari 2025", commodity: "Minyak Goreng", price: 18200 },
];

const dataProvinsi = [
  {
    month: "Januari 2025",
    commodity: "Beras",
    region: "DKI Jakarta",
    price: 15000,
  },
  {
    month: "Januari 2025",
    commodity: "Beras",
    region: "Jawa Barat",
    price: 14200,
  },
  {
    month: "Januari 2025",
    commodity: "Beras",
    region: "Jawa Tengah",
    price: 13800,
  },
  {
    month: "Februari 2025",
    commodity: "Beras",
    region: "DKI Jakarta",
    price: 15300,
  },
  {
    month: "Februari 2025",
    commodity: "Beras",
    region: "Jawa Barat",
    price: 14500,
  },
  {
    month: "Februari 2025",
    commodity: "Beras",
    region: "Jawa Tengah",
    price: 14000,
  },
  {
    month: "Januari 2025",
    commodity: "Gula Pasir",
    region: "DKI Jakarta",
    price: 18000,
  },
  {
    month: "Januari 2025",
    commodity: "Gula Pasir",
    region: "Jawa Barat",
    price: 17500,
  },
];

// ==========================================
// FUNGSI BANTU
// ==========================================

const formatPrice = (price) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

const bulanOrder = {
  Januari: 1,
  Februari: 2,
  Maret: 3,
  April: 4,
  Mei: 5,
  Juni: 6,
  Juli: 7,
  Agustus: 8,
  September: 9,
  Oktober: 10,
  November: 11,
  Desember: 12,
};

const getNilaiPeriode = (periode) => {
  const [bulan, tahun] = periode.split(" ");
  return Number(tahun) * 12 + bulanOrder[bulan];
};

const getDaftarPeriode = (data) =>
  [...new Set(data.map((item) => item.month))].sort(
    (a, b) => getNilaiPeriode(a) - getNilaiPeriode(b),
  );

function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function StatCard({ label, value, description }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <h3>{value}</h3>
      <span>{description}</span>
    </div>
  );
}

function DataTable({ data, showRegion = false }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>NO.</th>
            <th>PERIODE</th>
            <th>KOMODITAS</th>
            {showRegion && <th>PROVINSI</th>}
            <th>HARGA</th>
          </tr>
        </thead>

        <tbody>
          {data.length ? (
            data.map((item, index) => (
              <tr
                key={`${item.month}-${item.commodity}-${item.region || "nasional"}-${index}`}
              >
                <td>{String(index + 1).padStart(2, "0")}</td>
                <td>{item.month}</td>
                <td>
                  <strong>{item.commodity}</strong>
                </td>
                {showRegion && <td>{item.region}</td>}
                <td className="price-cell">{formatPrice(item.price)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={showRegion ? 5 : 4} className="empty-state">
                Data tidak ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// ==========================================
// HALAMAN DASHBOARD
// ==========================================

export function Dashboard() {
  return (
    <>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">FOOD PRICE INFORMATION SYSTEM</p>
          <h2>Informasi Harga Bahan Pokok</h2>
          <p>
            Pantau dan pahami perkembangan harga bahan pokok berdasarkan data
            historis nasional dan provinsi.
          </p>
        </div>
        <div className="welcome-decoration">H.</div>
      </section>

      <div className="stats-grid">
        <StatCard
          label="Total Komoditas"
          value="21"
          description="Jenis bahan pokok"
        />
        <StatCard
          label="Cakupan Wilayah"
          value="34"
          description="Provinsi di Indonesia"
        />
        <StatCard
          label="Periode Data"
          value="2021–2026"
          description="Januari 2021 – September 2026"
        />
      </div>

      <PageHeader
        eyebrow="OVERVIEW"
        title="Jelajahi Data Harga"
        description="Pilih halaman untuk melihat informasi harga bahan pokok."
      />

      <div className="overview-grid">
        <div className="overview-card">
          <span>01 / NASIONAL</span>
          <h3>Harga Nasional</h3>
          <p>Lihat perkembangan harga komoditas pada tingkat nasional.</p>
        </div>

        <div className="overview-card">
          <span>02 / PROVINSI</span>
          <h3>Harga Provinsi</h3>
          <p>Telusuri harga bahan pokok berdasarkan wilayah provinsi.</p>
        </div>

        <div className="overview-card">
          <span>03 / COMPARISON</span>
          <h3>Perbandingan Harga</h3>
          <p>Bandingkan harga komoditas antarprovinsi.</p>
        </div>

        <div className="overview-card">
          <span>04 / ANALYSIS</span>
          <h3>Analisis Perubahan</h3>
          <p>Amati kenaikan dan penurunan harga antarperiode.</p>
        </div>
      </div>
    </>
  );
}

// ==========================================
// HALAMAN HARGA NASIONAL
// ==========================================

export function HargaNasional() {
  const [search, setSearch] = useState("");
  const [commodity, setCommodity] = useState("Semua");
  const [sort, setSort] = useState("default");

  const daftarKomoditas = [
    ...new Set(dataNasional.map((item) => item.commodity)),
  ];

  const result = useMemo(() => {
    let rows = dataNasional.filter(
      (item) =>
        item.commodity.toLowerCase().includes(search.toLowerCase()) &&
        (commodity === "Semua" || item.commodity === commodity),
    );

    if (sort === "asc") rows.sort((a, b) => a.price - b.price);
    if (sort === "desc") rows.sort((a, b) => b.price - a.price);

    return rows;
  }, [search, commodity, sort]);

  return (
    <>
      <PageHeader
        eyebrow="NATIONAL DATA"
        title="Harga Nasional"
        description="Informasi harga bahan pokok pada tingkat nasional berdasarkan periode."
      />

      <div className="filter-panel">
        <div className="filter-field">
          <label>Cari komoditas</label>
          <input
            placeholder="Contoh: Beras"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label>Komoditas</label>
          <select
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
          >
            <option value="Semua">Semua</option>
            {daftarKomoditas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label>Urutkan harga</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="asc">Termurah</option>
            <option value="desc">Termahal</option>
          </select>
        </div>

        <button
          className="reset-button"
          onClick={() => {
            setSearch("");
            setCommodity("Semua");
            setSort("default");
          }}
        >
          Reset
        </button>
      </div>

      <div className="table-heading">
        <div>
          <h3>Riwayat Harga Nasional</h3>
          <p>{result.length} data contoh ditemukan</p>
        </div>
        <span className="table-badge">NASIONAL</span>
      </div>

      <DataTable data={result} />
    </>
  );
}

// ==========================================
// HALAMAN HARGA PROVINSI
// ==========================================

export function HargaProvinsi() {
  const [province, setProvince] = useState("Semua");
  const [commodity, setCommodity] = useState("Semua");

  const [jenisPeriode, setJenisPeriode] = useState("satu");
  const [periodeAwal, setPeriodeAwal] = useState("");
  const [periodeAkhir, setPeriodeAkhir] = useState("");

  const [sortPeriode, setSortPeriode] = useState("terbaru");

  const daftarProvinsi = [
    ...new Set(dataProvinsi.map((item) => item.region)),
  ].sort();

  const daftarKomoditas = [
    ...new Set(dataProvinsi.map((item) => item.commodity)),
  ].sort();

  const filteredData = dataProvinsi.filter(
    (item) =>
      (province === "Semua" || item.region === province) &&
      (commodity === "Semua" || item.commodity === commodity),
  );

  const daftarPeriode = getDaftarPeriode(filteredData);

  const dataPeriode = filteredData.filter((item) => {
    const nilaiPeriode = getNilaiPeriode(item.month);

    if (jenisPeriode === "satu") {
      return !periodeAwal || item.month === periodeAwal;
    }

    const nilaiAwal = periodeAwal ? getNilaiPeriode(periodeAwal) : -Infinity;

    const nilaiAkhir = periodeAkhir ? getNilaiPeriode(periodeAkhir) : Infinity;

    return nilaiPeriode >= nilaiAwal && nilaiPeriode <= nilaiAkhir;
  });

  const result = [...dataPeriode].sort((a, b) => {
    const selisih = getNilaiPeriode(a.month) - getNilaiPeriode(b.month);

    return sortPeriode === "terbaru" ? -selisih : selisih;
  });

  const handleReset = () => {
    setProvince("Semua");
    setCommodity("Semua");
    setJenisPeriode("satu");
    setPeriodeAwal("");
    setPeriodeAkhir("");
    setSortPeriode("terbaru");
  };

  return (
    <>
      <PageHeader
        eyebrow="PROVINCIAL DATA"
        title="Harga Provinsi"
        description="Telusuri harga komoditas berdasarkan provinsi dan periode."
      />

      <div className="filter-panel">
        <div className="filter-field">
          <label>Pilih provinsi</label>
          <select
            value={province}
            onChange={(e) => {
              setProvince(e.target.value);
              setPeriodeAwal("");
              setPeriodeAkhir("");
            }}
          >
            <option value="Semua">Semua</option>
            {daftarProvinsi.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label>Komoditas</label>
          <select
            value={commodity}
            onChange={(e) => {
              setCommodity(e.target.value);
              setPeriodeAwal("");
              setPeriodeAkhir("");
            }}
          >
            <option value="Semua">Semua</option>
            {daftarKomoditas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label>Jenis periode</label>
          <select
            value={jenisPeriode}
            onChange={(e) => {
              setJenisPeriode(e.target.value);
              setPeriodeAwal("");
              setPeriodeAkhir("");
            }}
          >
            <option value="satu">Satu Periode</option>
            <option value="range">Rentang Periode</option>
          </select>
        </div>

        <div className="filter-field">
          <label>
            {jenisPeriode === "satu" ? "Pilih periode" : "Periode awal"}
          </label>

          <select
            value={periodeAwal}
            onChange={(e) => {
              const nilai = e.target.value;
              setPeriodeAwal(nilai);

              if (
                periodeAkhir &&
                nilai &&
                getNilaiPeriode(periodeAkhir) < getNilaiPeriode(nilai)
              ) {
                setPeriodeAkhir("");
              }
            }}
          >
            <option value="">
              {jenisPeriode === "satu" ? "Semua periode" : "Dari awal"}
            </option>

            {daftarPeriode.map((periode) => (
              <option key={periode} value={periode}>
                {periode}
              </option>
            ))}
          </select>
        </div>

        {jenisPeriode === "range" && (
          <div className="filter-field">
            <label>Periode akhir</label>

            <select
              value={periodeAkhir}
              onChange={(e) => setPeriodeAkhir(e.target.value)}
            >
              <option value="">Sampai periode terakhir</option>

              {daftarPeriode
                .filter(
                  (periode) =>
                    !periodeAwal ||
                    getNilaiPeriode(periode) >= getNilaiPeriode(periodeAwal),
                )
                .map((periode) => (
                  <option key={periode} value={periode}>
                    {periode}
                  </option>
                ))}
            </select>
          </div>
        )}

        <div className="filter-field">
          <label>Urutkan periode</label>
          <select
            value={sortPeriode}
            onChange={(e) => setSortPeriode(e.target.value)}
          >
            <option value="terbaru">Terbaru ke Terlama</option>
            <option value="terlama">Terlama ke Terbaru</option>
          </select>
        </div>

        <button className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="table-heading">
        <div>
          <h3>Riwayat Harga Provinsi</h3>
          <p>{result.length} data ditemukan</p>
        </div>

        <span className="table-badge">PROVINSI</span>
      </div>

      <DataTable data={result} showRegion />
    </>
  );
}

// ==========================================
// HALAMAN PERBANDINGAN HARGA
// ==========================================

export function PerbandinganHarga() {
  const daftarKomoditas = [
    ...new Set(dataProvinsi.map((item) => item.commodity)),
  ];

  const [commodity, setCommodity] = useState("Beras");
  const [month, setMonth] = useState("Januari 2025");

  const daftarPeriode = getDaftarPeriode(dataProvinsi);

  const result = dataProvinsi.filter(
    (item) => item.commodity === commodity && item.month === month,
  );

  const highest = result.length
    ? Math.max(...result.map((item) => item.price))
    : 0;

  return (
    <>
      <PageHeader
        eyebrow="PRICE COMPARISON"
        title="Perbandingan Harga"
        description="Bandingkan harga komoditas antarprovinsi pada periode yang sama."
      />

      <div className="filter-panel">
        <div className="filter-field">
          <label>Komoditas</label>
          <select
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
          >
            {daftarKomoditas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label>Periode</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            {daftarPeriode.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-heading">
        <div>
          <h3>Hasil Perbandingan</h3>
          <p>
            {commodity} — {month}
          </p>
        </div>
      </div>

      <div className="comparison-list">
        {result.length ? (
          result.map((item) => (
            <div className="comparison-item" key={item.region}>
              <div className="comparison-info">
                <strong>{item.region}</strong>
                <span>{formatPrice(item.price)}</span>
              </div>

              <div className="comparison-track">
                <div
                  className="comparison-fill"
                  style={{
                    width: `${highest ? (item.price / highest) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="empty-state">Data tidak ditemukan.</p>
        )}
      </div>
    </>
  );
}

// ==========================================
// HALAMAN ANALISIS PERUBAHAN
// ==========================================

export function AnalisisPerubahan() {
  const [commodity, setCommodity] = useState("Beras");

  const daftarKomoditas = [
    ...new Set(dataNasional.map((item) => item.commodity)),
  ];

  const rows = dataNasional
    .filter((item) => item.commodity === commodity)
    .sort((a, b) => getNilaiPeriode(a.month) - getNilaiPeriode(b.month));

  const changes = rows.slice(1).map((item, index) => {
    const previous = rows[index].price;
    const difference = item.price - previous;
    const percentage = (difference / previous) * 100;

    return {
      ...item,
      previous,
      difference,
      percentage,
    };
  });

  return (
    <>
      <PageHeader
        eyebrow="PRICE ANALYSIS"
        title="Analisis Perubahan Harga"
        description="Lihat perubahan harga komoditas dari satu periode ke periode berikutnya."
      />

      <div className="filter-panel">
        <div className="filter-field">
          <label>Pilih komoditas</label>
          <select
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
          >
            {daftarKomoditas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-heading">
        <div>
          <h3>Perubahan Harga Nasional</h3>
          <p>Perbandingan terhadap periode sebelumnya.</p>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>PERIODE</th>
              <th>HARGA SEBELUMNYA</th>
              <th>HARGA SEKARANG</th>
              <th>PERUBAHAN</th>
              <th>PERSENTASE</th>
            </tr>
          </thead>

          <tbody>
            {changes.length ? (
              changes.map((item) => (
                <tr key={item.month}>
                  <td>{item.month}</td>
                  <td>{formatPrice(item.previous)}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td className="price-cell">
                    {item.difference > 0 ? "+" : ""}
                    {formatPrice(item.difference)}
                  </td>
                  <td>
                    {item.percentage > 0 ? "+" : ""}
                    {item.percentage.toFixed(2)}%
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="empty-state">
                  Belum ada data perubahan harga.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
