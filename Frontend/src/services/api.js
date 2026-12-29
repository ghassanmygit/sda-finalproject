const API_URL = "/api";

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

    url = nextLink?.href
      ? result.links
          .find((link) => link.rel === "next")
          .href.replace(
            /^https:\/\/iacademy\.oracle\.com\/ords\/id_b633_sql_s35\/ssbp/,
            "/api",
          )
      : null;
  }

  return allItems;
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
