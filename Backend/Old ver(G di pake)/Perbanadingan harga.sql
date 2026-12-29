SELECT 
    ROW_NUMBER() OVER (ORDER BY h.harga DESC, p.nama_provinsi ASC) AS peringkat,
    p.nama_provinsi AS provinsi,
    k.nama_komoditas AS komoditas,
    TO_CHAR(h.bulan, 'YYYY-MM') AS periode_kode,
    TO_CHAR(h.bulan, 'FMMonth YYYY', 'NLS_DATE_LANGUAGE=INDONESIAN') AS periode,
    h.harga,
    -- Otomatis hitung panjang progress bar (0 - 100%) dibanding harga tertinggi
    ROUND(
        (h.harga / NULLIF(MAX(h.harga) OVER (), 0)) * 100, 
        2
    ) AS persen_bar
FROM SSBP_HISTORIS_PROVINSI h
JOIN SSBP_PROVINSI p  ON p.id_provinsi  = h.id_provinsi
JOIN SSBP_KOMODITAS k ON k.id_komoditas = h.id_komoditas
WHERE 
    -- Wajib/filter komoditas (sesuai dropdown Komoditas)
    (:komoditas IS NULL OR LOWER(k.nama_komoditas) = LOWER(:komoditas))
    
    -- Filter 1 periode (sesuai dropdown Periode, format: YYYY-MM)
    AND (:bulan IS NULL OR h.bulan = TO_DATE(:bulan || '-01', 'YYYY-MM-DD'))
ORDER BY 
    CASE WHEN LOWER(:sort) = 'asc' THEN h.harga END ASC,
    CASE WHEN LOWER(:sort) = 'desc' OR :sort IS NULL THEN h.harga END DESC,
    p.nama_provinsi ASC