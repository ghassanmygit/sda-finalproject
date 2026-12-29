SELECT 
    ROW_NUMBER() OVER (
        ORDER BY 
            CASE WHEN LOWER(:sort) = 'harga_asc'    THEN harga END ASC,
            CASE WHEN LOWER(:sort) = 'harga_desc'   THEN harga END DESC,
            CASE WHEN LOWER(:sort) = 'periode_asc'  THEN tgl_bulan END ASC,
            tgl_bulan DESC,
            provinsi ASC
    ) AS no_urut,
    periode_kode,
    periode,
    komoditas,
    provinsi,
    harga,
    persen_bar
FROM SSBP_V_PROVINSI
WHERE (:provinsi  IS NULL OR LOWER(:provinsi) = 'semua'  OR LOWER(provinsi) = LOWER(:provinsi))
  AND (:komoditas IS NULL OR LOWER(:komoditas) = 'semua' OR LOWER(komoditas) = LOWER(:komoditas))
  AND (:bulan     IS NULL OR periode_kode = :bulan)
  AND (:dari      IS NULL OR periode_kode >= :dari)
  AND (:sampai    IS NULL OR periode_kode <= :sampai)
ORDER BY no_urut ASC