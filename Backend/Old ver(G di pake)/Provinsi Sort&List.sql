SELECT 
    ROW_NUMBER() OVER (
        ORDER BY 
            CASE WHEN LOWER(:sort) = 'periode_asc'  THEN h.bulan END ASC,
            CASE WHEN LOWER(:sort) = 'periode_desc' THEN h.bulan END DESC,
            CASE WHEN LOWER(:sort) = 'harga_asc'    THEN h.harga END ASC,
            CASE WHEN LOWER(:sort) = 'harga_desc'   THEN h.harga END DESC,
            h.bulan DESC,
            k.nama_komoditas ASC
    ) AS no_urut,
    TO_CHAR(h.bulan, 'YYYY-MM') AS periode_kode,
    TO_CHAR(h.bulan, 'FMMonth YYYY', 'NLS_DATE_LANGUAGE=INDONESIAN') AS periode,
    k.nama_komoditas AS komoditas,
    p.nama_provinsi AS provinsi,
    h.harga
FROM SSBP_HISTORIS_PROVINSI h
JOIN SSBP_PROVINSI p  ON p.id_provinsi  = h.id_provinsi
JOIN SSBP_KOMODITAS k ON k.id_komoditas = h.id_komoditas
WHERE 
    -- Filter Provinsi (kosongkan atau isi 'Semua' untuk tampil semua)
    (:provinsi IS NULL OR LOWER(:provinsi) = 'semua' 
        OR LOWER(p.nama_provinsi) = LOWER(:provinsi))
    
    -- Filter Komoditas (kosongkan atau isi 'Semua' untuk tampil semua)
    AND (:komoditas IS NULL OR LOWER(:komoditas) = 'semua' 
        OR LOWER(k.nama_komoditas) = LOWER(:komoditas))
    
    -- Filter 1 Waktu Spesifik (contoh: 2025-01)
    AND (:bulan IS NULL OR h.bulan = TO_DATE(:bulan || '-01', 'YYYY-MM-DD'))
    
    -- Filter Range Waktu (contoh: dari=2025-01 & sampai=2025-06)
    AND (:dari IS NULL OR h.bulan >= TO_DATE(:dari || '-01', 'YYYY-MM-DD'))
    AND (:sampai IS NULL OR h.bulan <= TO_DATE(:sampai || '-01', 'YYYY-MM-DD'))
ORDER BY 
    CASE WHEN LOWER(:sort) = 'periode_asc'  THEN h.bulan END ASC,
    CASE WHEN LOWER(:sort) = 'periode_desc' THEN h.bulan END DESC,
    CASE WHEN LOWER(:sort) = 'harga_asc'    THEN h.harga END ASC,
    CASE WHEN LOWER(:sort) = 'harga_desc'   THEN h.harga END DESC,
    h.bulan DESC,
    k.nama_komoditas ASC