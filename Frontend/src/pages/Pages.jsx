import { useEffect, useMemo, useState } from "react";
import {
  getHargaNasional,
  getHargaProvinsiPage,
  getGrafSelisih,
  getMaster,
} from "../services/api";
import { manualSort } from "../utils/sorting";

// ==========================================
// FUNGSI BANTU
// ==========================================

const formatPrice = (price) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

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

const namaBulan = Object.keys(bulanOrder);

const getNilaiPeriode = (periode) => {
  if (!periode) return 0;

  const [bulan, tahun] = periode.split(" ");
  return Number(tahun) * 12 + (bulanOrder[bulan] || 0);
};

const getPeriodCode = (periode) => {
  if (!periode) return "";

  const [bulan, tahun] = periode.split(" ");
  const nomorBulan = bulanOrder[bulan];

  if (!nomorBulan || !tahun) return "";

  return `${tahun}-${String(nomorBulan).padStart(2, "0")}`;
};

const getPeriodLabel = (periodCode) => {
  if (!periodCode) return "";

  const [tahun, bulan] = periodCode.split("-");
  const nama = namaBulan[Number(bulan) - 1];

  return nama && tahun ? `${nama} ${tahun}` : periodCode;
};

const getDaftarPeriode = (data) =>
  [...new Set(data.map((item) => item.month).filter(Boolean))].sort(
    (a, b) => getNilaiPeriode(b) - getNilaiPeriode(a),
  );

// ==========================================
// NORMALISASI DATA API
// ==========================================

const normalizeNasional = (items) =>
  items.map((item) => ({
    month: item.periode || "",
    periodCode: item.periode_kode || "",
    commodity: item.komoditas || "",
    previousPrice: Number(item.harga_sebelumnya),
    price: Number(item.harga_sekarang),
    difference: Number(item.perubahan_rp),
    percentage: Number(item.persentase_perubahan),
  }));

const normalizeProvinsi = (items) =>
  items.map((item) => ({
    month: item.periode || "",
    periodCode: item.periode_kode || "",
    commodity: item.komoditas || "",
    region: item.provinsi || "",
    price: Number(item.harga),
    barPercent: Number(item.persen_bar || 0),
  }));

const normalizeGrafSelisih = (items) =>
  items.map((item) => ({
    commodity: item.komoditas || "",
    periodCode: item.periode_kode || "",
    month: getPeriodLabel(item.periode_kode),
    origin: item.node_asal || "",
    originPrice: Number(item.harga_asal),
    destination: item.node_tujuan || "",
    destinationPrice: Number(item.harga_tujuan),
    difference: Number(item.selisih_rp),
    weight: Number(item.bobot_jarak_harga),
  }));

// ==========================================
// ALGORITMA SORTING MANUAL
// ==========================================

function bubbleSort(data, compare) {
  const result = [...data];

  for (let i = 0; i < result.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < result.length - 1 - i; j++) {
      if (compare(result[j], result[j + 1]) > 0) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return result;
}

function selectionSort(data, compare) {
  const result = [...data];

  for (let i = 0; i < result.length - 1; i++) {
    let selectedIndex = i;

    for (let j = i + 1; j < result.length; j++) {
      if (compare(result[j], result[selectedIndex]) < 0) {
        selectedIndex = j;
      }
    }

    if (selectedIndex !== i) {
      const temp = result[i];
      result[i] = result[selectedIndex];
      result[selectedIndex] = temp;
    }
  }

  return result;
}

function manualSort(data, method, compare) {
  if (method === "bubble") {
    return bubbleSort(data, compare);
  }

  if (method === "selection") {
    return selectionSort(data, compare);
  }

  return [...data];
}

// ==========================================
// CUSTOM HOOK
// ==========================================

function useApiData(fetchFunction, normalizeFunction) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const response = await fetchFunction();

        if (active) {
          setData(normalizeFunction(response));
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Gagal mengambil data.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      active = false;
    };
  }, [fetchFunction, normalizeFunction]);

  return { data, loading, error };
}

// ==========================================
// CUSTOM HOOK HARGA PROVINSI
// ==========================================

function useHargaProvinsi() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchProvinsi() {
      try {
        setLoading(true);
        setError("");
        setProgress(0);

        const limit = 500;
        let offset = 0;
        let allItems = [];
        let hasMore = true;

        while (hasMore && active) {
          const response = await getHargaProvinsiPage(limit, offset);

          const items = Array.isArray(response)
            ? response
            : response?.items || response?.data || [];

          allItems = [...allItems, ...items];

          if (active) {
            setData(normalizeProvinsi(allItems));
            setProgress(allItems.length);
          }

          hasMore = response?.hasMore ?? items.length === limit;

          if (items.length === 0) {
            hasMore = false;
          }

          offset += items.length;
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Gagal mengambil data harga provinsi.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProvinsi();

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error, progress };
}

function useMasterData(tipe) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchMaster() {
      try {
        setLoading(true);
        setError("");

        const response = await getMaster(tipe);

        const items = Array.isArray(response)
          ? response
          : response?.items || [];

        if (active) {
          setData(
            items.map((item) => ({
              code: item.kode,
              label: item.label,
            })),
          );
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Gagal mengambil data dropdown.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchMaster();

    return () => {
      active = false;
    };
  }, [tipe]);

  return { data, loading, error };
}

// Fungsi pembungkus agar referensi fungsi tetap stabil.
const fetchNasional = () => getHargaNasional();
const fetchGrafSelisih = () => getGrafSelisih();

const normalizeNasionalStable = (items) => normalizeNasional(items);
const normalizeGrafStable = (items) => normalizeGrafSelisih(items);

// ==========================================
// KOMPONEN UMUM
// ==========================================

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
                key={`${item.periodCode}-${item.commodity}-${item.region || "nasional"}-${index}`}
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

function SortControls({
  method,
  setMethod,
  direction,
  setDirection,
  label = "Metode pengurutan",
}) {
  return (
    <>
      <div className="filter-field">
        <label>{label}</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="bubble">Bubble Sort</option>
          <option value="selection">Selection Sort</option>
        </select>
      </div>

      <div className="filter-field">
        <label>Urutan</label>
        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
        >
          <option value="asc">Terkecil / Terlama ke Terbesar / Terbaru</option>
          <option value="desc">Terbesar / Terbaru ke Terkecil / Terlama</option>
        </select>
      </div>
    </>
  );
}

function LoadingMessage({ text = "Memuat data..." }) {
  return <p>{text}</p>;
}

function ErrorMessage({ message }) {
  return <p className="empty-state">{message}</p>;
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
  const { data, loading, error } = useApiData(
    fetchNasional,
    normalizeNasionalStable,
  );

  const {
    data: masterKomoditas,
    loading: loadingMaster,
    error: errorMaster,
  } = useMasterData("komoditas");

  const [search, setSearch] = useState("");
  const [commodity, setCommodity] = useState("Semua");
  const [sortMethod, setSortMethod] = useState("bubble");
  const [sortDirection, setSortDirection] = useState("asc");

  const result = useMemo(() => {
    const rows = data.filter(
      (item) =>
        item.commodity.toLowerCase().includes(search.toLowerCase()) &&
        (commodity === "Semua" || item.commodity === commodity),
    );

    return manualSort(rows, sortMethod, (a, b) =>
      sortDirection === "asc" ? a.price - b.price : b.price - a.price,
    );
  }, [data, search, commodity, sortMethod, sortDirection]);

  const handleReset = () => {
    setSearch("");
    setCommodity("Semua");
    setSortMethod("bubble");
    setSortDirection("asc");
  };

  return (
    <>
      <PageHeader
        eyebrow="NATIONAL DATA"
        title="Harga Nasional"
        description="Informasi harga bahan pokok pada tingkat nasional berdasarkan periode."
      />

      {loading && <LoadingMessage text="Memuat data harga nasional..." />}
      {error && <ErrorMessage message={error} />}
      {errorMaster && <ErrorMessage message={errorMaster} />}

      {!loading && !error && !loadingMaster && !errorMaster && (
        <>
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
                {masterKomoditas.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <SortControls
              method={sortMethod}
              setMethod={setSortMethod}
              direction={sortDirection}
              setDirection={setSortDirection}
              label="Metode pengurutan harga"
            />

            <button className="reset-button" onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className="table-heading">
            <div>
              <h3>Riwayat Harga Nasional</h3>
              <p>{result.length} data ditemukan</p>
            </div>
            <span className="table-badge">NASIONAL</span>
          </div>

          <DataTable data={result} />
        </>
      )}
    </>
  );
}

// ==========================================
// HALAMAN HARGA PROVINSI
// ==========================================

export function HargaProvinsi() {
  const { data, loading, error, progress } = useHargaProvinsi();

  const {
    data: masterProvinsi,
    loading: loadingProvinsi,
    error: errorProvinsi,
  } = useMasterData("provinsi");

  const {
    data: masterKomoditas,
    loading: loadingKomoditas,
    error: errorKomoditas,
  } = useMasterData("komoditas");

  const {
    data: masterPeriode,
    loading: loadingPeriode,
    error: errorPeriode,
  } = useMasterData("periode");

  const [province, setProvince] = useState("Semua");
  const [commodity, setCommodity] = useState("Semua");

  const [jenisPeriode, setJenisPeriode] = useState("satu");
  const [periodeAwal, setPeriodeAwal] = useState("");
  const [periodeAkhir, setPeriodeAkhir] = useState("");

  const [sortMethod, setSortMethod] = useState("bubble");
  const [sortDirection, setSortDirection] = useState("desc");

  const filteredData = useMemo(
    () =>
      data.filter(
        (item) =>
          (province === "Semua" || item.region === province) &&
          (commodity === "Semua" || item.commodity === commodity),
      ),
    [data, province, commodity],
  );

  const daftarPeriode = masterPeriode.map((item) => item.label);

  const dataPeriode = useMemo(
    () =>
      filteredData.filter((item) => {
        if (jenisPeriode === "satu") {
          return !periodeAwal || item.month === periodeAwal;
        }

        const nilaiPeriode = getNilaiPeriode(item.month);
        const nilaiAwal = periodeAwal
          ? getNilaiPeriode(periodeAwal)
          : -Infinity;
        const nilaiAkhir = periodeAkhir
          ? getNilaiPeriode(periodeAkhir)
          : Infinity;

        return nilaiPeriode >= nilaiAwal && nilaiPeriode <= nilaiAkhir;
      }),
    [filteredData, jenisPeriode, periodeAwal, periodeAkhir],
  );

  const result = useMemo(() => {
    const compare = (a, b) => {
      const difference = getNilaiPeriode(a.month) - getNilaiPeriode(b.month);

      return sortDirection === "desc" ? -difference : difference;
    };

    // Algoritma manual digunakan untuk data maksimal 2.000 baris.
    if (dataPeriode.length <= 2000) {
      return manualSort(dataPeriode, sortMethod, compare);
    }

    // Fallback untuk menjaga performa pada data berukuran besar.
    return [...dataPeriode].sort(compare);
  }, [dataPeriode, sortMethod, sortDirection]);

  const handleReset = () => {
    setProvince("Semua");
    setCommodity("Semua");
    setJenisPeriode("satu");
    setPeriodeAwal("");
    setPeriodeAkhir("");
    setSortMethod("bubble");
    setSortDirection("desc");
  };

  const masterLoading = loadingProvinsi || loadingKomoditas || loadingPeriode;

  const masterError = errorProvinsi || errorKomoditas || errorPeriode;

  return (
    <>
      <PageHeader
        eyebrow="PROVINCIAL DATA"
        title="Harga Provinsi"
        description="Telusuri harga komoditas berdasarkan provinsi dan periode."
      />

      {loading && (
        <LoadingMessage
          text={`Memuat data harga provinsi... ${progress.toLocaleString("id-ID")} baris diterima`}
        />
      )}
      {error && <ErrorMessage message={error} />}
      {masterError && <ErrorMessage message={masterError} />}

      {!loading && !error && !masterLoading && !masterError && (
        <>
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
                {masterProvinsi.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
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
                {masterKomoditas.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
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
                        getNilaiPeriode(periode) >=
                          getNilaiPeriode(periodeAwal),
                    )
                    .map((periode) => (
                      <option key={periode} value={periode}>
                        {periode}
                      </option>
                    ))}
                </select>
              </div>
            )}

            <SortControls
              method={sortMethod}
              setMethod={setSortMethod}
              direction={sortDirection}
              setDirection={setSortDirection}
              label="Metode pengurutan periode"
            />

            <button className="reset-button" onClick={handleReset}>
              Reset
            </button>
          </div>

          {dataPeriode.length > 2000 && (
            <p className="empty-state">
              Data lebih dari 2.000 baris. Pengurutan otomatis digunakan untuk
              menjaga performa website.
            </p>
          )}

          <div className="table-heading">
            <div>
              <h3>Riwayat Harga Provinsi</h3>
              <p>{result.length.toLocaleString("id-ID")} data ditemukan</p>
            </div>
            <span className="table-badge">PROVINSI</span>
          </div>

          <DataTable data={result} showRegion />
        </>
      )}
    </>
  );
}

// ==========================================
// HALAMAN PERBANDINGAN HARGA
// ==========================================

export function PerbandinganHarga() {
  const { data, loading, error } = useApiData(
    fetchGrafSelisih,
    normalizeGrafStable,
  );

  const {
    data: masterKomoditas,
    loading: loadingKomoditas,
    error: errorKomoditas,
  } = useMasterData("komoditas");

  const {
    data: masterPeriode,
    loading: loadingPeriode,
    error: errorPeriode,
  } = useMasterData("periode");

  const [commodity, setCommodity] = useState("");
  const [period, setPeriod] = useState("");
  const [sortMethod, setSortMethod] = useState("bubble");
  const [sortDirection, setSortDirection] = useState("asc");

  const availableCommodities = [...new Set(data.map((item) => item.commodity))];

  const availablePeriods = [...new Set(data.map((item) => item.periodCode))];

  const selectedCommodity = commodity || availableCommodities[0] || "";
  const selectedPeriod = period || availablePeriods[0] || "";

  const result = useMemo(() => {
    const rows = data.filter(
      (item) =>
        item.commodity === selectedCommodity &&
        item.periodCode === selectedPeriod,
    );

    return manualSort(rows, sortMethod, (a, b) =>
      sortDirection === "asc"
        ? a.destinationPrice - b.destinationPrice
        : b.destinationPrice - a.destinationPrice,
    );
  }, [data, selectedCommodity, selectedPeriod, sortMethod, sortDirection]);

  const highest = result.length
    ? Math.max(
        ...result.flatMap((item) => [item.originPrice, item.destinationPrice]),
      )
    : 0;

  const masterLoading = loadingKomoditas || loadingPeriode;
  const masterError = errorKomoditas || errorPeriode;

  return (
    <>
      <PageHeader
        eyebrow="PRICE COMPARISON"
        title="Perbandingan Harga"
        description="Bandingkan harga komoditas antara DKI Jakarta dan provinsi tujuan pada periode yang sama."
      />

      {loading && <LoadingMessage text="Memuat data perbandingan..." />}
      {error && <ErrorMessage message={error} />}
      {masterError && <ErrorMessage message={masterError} />}

      {!loading && !error && !masterLoading && !masterError && (
        <>
          <div className="filter-panel">
            <div className="filter-field">
              <label>Komoditas</label>
              <select
                value={selectedCommodity}
                onChange={(e) => setCommodity(e.target.value)}
              >
                {masterKomoditas.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label>Periode</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setPeriod(e.target.value)}
              >
                {masterPeriode.map((item) => (
                  <option key={item.code} value={getPeriodCode(item.label)}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <SortControls
              method={sortMethod}
              setMethod={setSortMethod}
              direction={sortDirection}
              setDirection={setSortDirection}
              label="Metode pengurutan harga tujuan"
            />
          </div>

          <div className="table-heading">
            <div>
              <h3>Hasil Perbandingan</h3>
              <p>
                {selectedCommodity} — {getPeriodLabel(selectedPeriod)}
              </p>
            </div>
          </div>

          <div className="comparison-list">
            {result.length ? (
              result.map((item) => (
                <div
                  className="comparison-item"
                  key={`${item.origin}-${item.destination}`}
                >
                  <div className="comparison-info">
                    <strong>
                      {item.origin} → {item.destination}
                    </strong>
                    <span>
                      {formatPrice(item.originPrice)} →{" "}
                      {formatPrice(item.destinationPrice)}
                    </span>
                  </div>

                  <div className="comparison-track">
                    <div
                      className="comparison-fill"
                      style={{
                        width: `${
                          highest ? (item.destinationPrice / highest) * 100 : 0
                        }%`,
                      }}
                    />
                  </div>

                  <div className="comparison-info">
                    <span>Selisih: {formatPrice(item.difference)}</span>
                    <span>Bobot: {formatPrice(item.weight)}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="empty-state">
                Data perbandingan untuk komoditas dan periode ini belum tersedia
                dari endpoint grafik.
              </p>
            )}
          </div>
        </>
      )}
    </>
  );
}

// ==========================================
// HALAMAN ANALISIS PERUBAHAN
// ==========================================

export function AnalisisPerubahan() {
  const { data, loading, error } = useApiData(
    fetchNasional,
    normalizeNasionalStable,
  );

  const {
    data: masterKomoditas,
    loading: loadingMaster,
    error: errorMaster,
  } = useMasterData("komoditas");

  const [commodity, setCommodity] = useState("");
  const [sortMethod, setSortMethod] = useState("bubble");
  const [sortDirection, setSortDirection] = useState("asc");

  const selectedCommodity = commodity || masterKomoditas[0]?.label || "";

  const rows = useMemo(() => {
    const filteredRows = data.filter(
      (item) => item.commodity === selectedCommodity,
    );

    return manualSort(filteredRows, sortMethod, (a, b) => {
      const difference = getNilaiPeriode(a.month) - getNilaiPeriode(b.month);

      return sortDirection === "asc" ? difference : -difference;
    });
  }, [data, selectedCommodity, sortMethod, sortDirection]);

  return (
    <>
      <PageHeader
        eyebrow="PRICE ANALYSIS"
        title="Analisis Perubahan Harga"
        description="Lihat perubahan harga komoditas dari satu periode ke periode berikutnya."
      />

      {loading && <LoadingMessage text="Memuat data analisis..." />}
      {error && <ErrorMessage message={error} />}
      {errorMaster && <ErrorMessage message={errorMaster} />}

      {!loading && !error && !loadingMaster && !errorMaster && (
        <>
          <div className="filter-panel">
            <div className="filter-field">
              <label>Pilih komoditas</label>
              <select
                value={selectedCommodity}
                onChange={(e) => setCommodity(e.target.value)}
              >
                {masterKomoditas.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <SortControls
              method={sortMethod}
              setMethod={setSortMethod}
              direction={sortDirection}
              setDirection={setSortDirection}
              label="Metode pengurutan periode"
            />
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
                {rows.length ? (
                  rows.map((item) => (
                    <tr key={`${item.periodCode}-${item.commodity}`}>
                      <td>{item.month}</td>
                      <td>{formatPrice(item.previousPrice)}</td>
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
      )}
    </>
  );
}
