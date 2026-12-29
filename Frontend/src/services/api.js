const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

async function fetchAllPages(endpoint) {
  let url = `${API_URL}/${endpoint}`;
  let allItems = [];

  while (url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Gagal mengambil data dari endpoint ${endpoint}`);
    }

    const result = await response.json();

    const items = Array.isArray(result)
      ? result
      : result?.items || result?.data || [];

    allItems = [...allItems, ...items];

    const nextLink = result?.links?.find((link) => link.rel === "next");

    url = nextLink?.href || null;
  }

  return allItems;
}

// Mengambil data master untuk dropdown
export async function getMaster(tipe) {
  return fetchAllPages(`master/${encodeURIComponent(tipe)}`);
}

// Mengambil data harga nasional
export async function getHargaNasional() {
  return fetchAllPages("nasional");
}

// Mengambil data harga provinsi
export async function getHargaProvinsi() {
  return fetchAllPages("provinsi");
}

// Mengambil data grafik selisih
export async function getGrafSelisih() {
  return fetchAllPages("graf-selisih");
}
