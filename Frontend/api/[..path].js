const ORDS_URL = "https://iacademy.oracle.com/ords/id_b633_sql_s35/ssbp";

export default async function handler(req, res) {
  try {
    const path = req.query.path;

    if (!path) {
      return res.status(400).json({
        error: "Endpoint tidak ditemukan",
      });
    }

    const endpoint = Array.isArray(path) ? path.join("/") : path;

    const queryIndex = req.url.indexOf("?");

    const query = queryIndex !== -1 ? req.url.substring(queryIndex) : "";

    const targetUrl = `${ORDS_URL}/${endpoint}${query}`;

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        Accept: "application/json",
      },
    });

    const contentType = response.headers.get("content-type");

    if (contentType) {
      res.setHeader("Content-Type", contentType);
    }

    const data = await response.text();

    return res.status(response.status).send(data);
  } catch (error) {
    console.error("Proxy error:", error);

    return res.status(500).json({
      error: "Gagal menghubungi server ORDS",
    });
  }
}
