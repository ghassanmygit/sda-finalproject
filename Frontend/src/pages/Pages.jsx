// HALAMAN HARGA PROVINSI
export function HargaProvinsi() {
  const [province, setProvince] = useState("Semua");
  const [commodity, setCommodity] = useState("Semua");

  const [jenisPeriode, setJenisPeriode] = useState("satu");
  const [periodeAwal, setPeriodeAwal] = useState("");
  const [periodeAkhir, setPeriodeAkhir] = useState("");

  const [sortPeriode, setSortPeriode] = useState("terbaru");

  // Urutan bulan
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

  // Mengubah periode menjadi angka agar mudah dibandingkan
  const getNilaiPeriode = (periode) => {
    const [bulan, tahun] = periode.split(" ");

    return Number(tahun) * 12 + bulanOrder[bulan];
  };

  // Filter provinsi dan komoditas terlebih dahulu
  const filteredData = dataProvinsi.filter(
    (item) =>
      (province === "Semua" || item.region === province) &&
      (commodity === "Semua" || item.commodity === commodity),
  );

  // Mengambil daftar periode yang tersedia
  const daftarPeriode = [
    ...new Set(filteredData.map((item) => item.month)),
  ].sort((a, b) => getNilaiPeriode(a) - getNilaiPeriode(b));

  // Filter berdasarkan periode
  const dataPeriode = filteredData.filter((item) => {
    const nilaiPeriode = getNilaiPeriode(item.month);

    if (jenisPeriode === "satu") {
      return !periodeAwal || item.month === periodeAwal;
    }

    const nilaiAwal = periodeAwal ? getNilaiPeriode(periodeAwal) : -Infinity;

    const nilaiAkhir = periodeAkhir ? getNilaiPeriode(periodeAkhir) : Infinity;

    return nilaiPeriode >= nilaiAwal && nilaiPeriode <= nilaiAkhir;
  });

  // Sorting berdasarkan periode
  const result = [...dataPeriode].sort((a, b) => {
    const selisih = getNilaiPeriode(a.month) - getNilaiPeriode(b.month);

    return sortPeriode === "terbaru" ? -selisih : selisih;
  });

  // Reset seluruh filter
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
        {/* FILTER PROVINSI */}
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
            <option>Semua</option>
            <option>DKI Jakarta</option>
            <option>Jawa Barat</option>
            <option>Jawa Tengah</option>
          </select>
        </div>

        {/* FILTER KOMODITAS */}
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
            <option>Semua</option>
            <option>Beras</option>
            <option>Gula Pasir</option>
          </select>
        </div>

        {/* JENIS PERIODE */}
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

        {/* PERIODE AWAL / SATU PERIODE */}
        <div className="filter-field">
          <label>
            {jenisPeriode === "satu" ? "Pilih periode" : "Periode awal"}
          </label>

          <select
            value={periodeAwal}
            onChange={(e) => {
              setPeriodeAwal(e.target.value);

              if (
                periodeAkhir &&
                e.target.value &&
                getNilaiPeriode(periodeAkhir) < getNilaiPeriode(e.target.value)
              ) {
                setPeriodeAkhir("");
              }
            }}
          >
            <option value="">Semua periode</option>

            {daftarPeriode.map((periode) => (
              <option key={periode} value={periode}>
                {periode}
              </option>
            ))}
          </select>
        </div>

        {/* PERIODE AKHIR */}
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

        {/* SORTING PERIODE */}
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

        {/* RESET */}
        <button className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* HASIL DATA */}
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
