const API_URL = "/api";

// Cache sementara agar request yang sama tidak diulang
const cache = new Map();

async function fetchData(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${url}`);
  }

  const result = await response.json();

  cache.set(url, result);
  return result;
}

// Untuk endpoint yang mengambil seluruh halaman
async function fetchAllPages(endpoint) {
  let url = `${API_URL}/${endpoint}`;
  let allItems = [];

  while (url) {
    const result = await fetchData(url);

    const items = Array.isArray(result)
      ? result
      : result?.items || result?.data || [];

    allItems = [...allItems, ...items];

    const nextLink = result?.links?.find((link) => link.rel === "next");

    url = nextLink?.href || null;
  }

  return allItems;
}

// Mengambil satu halaman data provinsi saja
export async function getHargaProvinsiPage(limit = 500, offset = 0) {
  const url = `${API_URL}/provinsi?limit=${limit}&offset=${offset}`;
  return fetchData(url);
}

export async function getMaster(tipe) {
  return fetchAllPages(`master/${encodeURIComponent(tipe)}`);
}

export async function getHargaNasional() {
  return fetchAllPages("nasional");
}

export async function getHargaProvinsi() {
  return fetchAllPages("provinsi");
}

export async function getGrafSelisih() {
  return fetchAllPages("graf-selisih");
}
