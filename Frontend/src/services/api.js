const API_URL = import.meta.env.VITE_API_URL;

export async function getHargaNasional() {
  const response = await fetch(`${API_URL}/harga/nasional/`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data nasional");
  }

  return response.json();
}

export async function getHargaProvinsi() {
  let url = `${API_URL}/provinsi`;
  let semuaData = [];

  while (url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Gagal mengambil data provinsi");
    }

    const data = await response.json();

    const dataFormatReact = data.items.map((item) => ({
      month: item.periode,
      commodity: item.komoditas,
      region: item.provinsi,
      price: item.harga,
      periodCode: item.periode_kode,
    }));

    semuaData = [...semuaData, ...dataFormatReact];

    url = data.links?.find((link) => link.rel === "next")?.href || null;
  }

  return semuaData;
}
