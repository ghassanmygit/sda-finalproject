SELECT 
    ROW_NUMBER() OVER (
        ORDER BY 
            CASE WHEN LOWER(:sort) = 'harga_asc'    THEN harga_sekarang END ASC,
            CASE WHEN LOWER(:sort) = 'harga_desc'   THEN harga_sekarang END DESC,
            CASE WHEN LOWER(:sort) = 'periode_asc'  THEN tgl_bulan END ASC,
            tgl_bulan DESC,
            komoditas ASC
    ) AS no_urut,
    periode_kode,
    periode,
    komoditas,
    harga_sebelumnya,
    harga_sekarang,
    perubahan_rp,
    persentase_perubahan
FROM SSBP_V_NASIONAL
WHERE (:komoditas IS NULL OR LOWER(:komoditas) = 'semua' OR LOWER(komoditas) = LOWER(:komoditas))
  AND (:search    IS NULL OR LOWER(komoditas) LIKE '%' || LOWER(:search) || '%')
  AND (:bulan     IS NULL OR periode_kode = :bulan)
ORDER BY no_urut ASC