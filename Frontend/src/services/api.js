const API_URL = import.meta.env.VITE_API_URL;

export async function getHargaNasional() {
  const response = await fetch(`${API_URL}/harga/nasional/`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data nasional");
  }

  return response.json();
}
