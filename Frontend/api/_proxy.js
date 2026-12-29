const ORDS_URL = "https://iacademy.oracle.com/ords/id_b633_sql_s35/ssbp";

export async function proxy(req, res, endpoint) {
  try {
    const incoming = new URL(req.url, "https://vercel.local");

    const targetUrl = `${ORDS_URL}/${endpoint}${incoming.search}`;

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        Accept: "application/json",
      },
    });

    const contentType = response.headers.get("content-type") || "";
    const body = await response.text();

    if (contentType.includes("application/json")) {
      const data = JSON.parse(body);

      // Arahkan pagination ORDS kembali melalui Vercel.
      if (Array.isArray(data.links)) {
        data.links = data.links.map((link) => {
          if (!link.href) return link;

          const nextUrl = new URL(link.href, ORDS_URL);
          const prefix = new URL(ORDS_URL).pathname;

          if (nextUrl.pathname.startsWith(prefix)) {
            return {
              ...link,
              href:
                "/api" + nextUrl.pathname.slice(prefix.length) + nextUrl.search,
            };
          }

          return link;
        });
      }

      return res.status(response.status).json(data);
    }

    return res.status(response.status).send(body);
  } catch (error) {
    console.error("Proxy error:", error);

    return res.status(500).json({
      error: "Gagal menghubungi ORDS",
      detail: error.message,
    });
  }
}
