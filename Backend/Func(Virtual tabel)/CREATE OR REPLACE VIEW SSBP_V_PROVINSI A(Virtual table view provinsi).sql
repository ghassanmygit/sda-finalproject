CREATE OR REPLACE VIEW SSBP_V_PROVINSI AS
SELECT 
    p.nama_provinsi AS provinsi,
    k.nama_komoditas AS komoditas,
    TO_CHAR(h.bulan, 'YYYY-MM') AS periode_kode,
    TO_CHAR(h.bulan, 'FMMonth YYYY', 'NLS_DATE_LANGUAGE=INDONESIAN') AS periode,
    h.bulan AS tgl_bulan,
    h.harga,
    -- Otomatis hitung panjang progress bar (0 - 100%) dibanding harga tertinggi di bulan & komoditas yg sama
    ROUND(
        (h.harga / NULLIF(MAX(h.harga) OVER (PARTITION BY h.id_komoditas, h.bulan), 0)) * 100,
        2
    ) AS persen_bar
FROM SSBP_HISTORIS_PROVINSI h
JOIN SSBP_PROVINSI p  ON p.id_provinsi  = h.id_provinsi
JOIN SSBP_KOMODITAS k ON k.id_komoditas = h.id_komoditas;