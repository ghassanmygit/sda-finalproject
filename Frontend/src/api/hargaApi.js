const API_URL = "GANTI_DENGAN_URL_ORDS";

export async function getHargaNasional() {
  const response = await fetch(`${API_URL}/harga/nasional/`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data nasional");
  }

  return await response.json();
}

export async function getHargaProvinsi() {
  const response = await fetch(`${API_URL}/harga/provinsi/`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data provinsi");
  }

  return await response.json();
}
