CREATE OR REPLACE VIEW SSBP_V_NASIONAL AS
SELECT 
    k.nama_komoditas AS komoditas,
    TO_CHAR(n.bulan, 'YYYY-MM') AS periode_kode,
    TO_CHAR(n.bulan, 'FMMonth YYYY', 'NLS_DATE_LANGUAGE=INDONESIAN') AS periode,
    n.bulan AS tgl_bulan,
    n.harga AS harga_sekarang,
    LAG(n.harga) OVER (PARTITION BY n.id_komoditas ORDER BY n.bulan) AS harga_sebelumnya,
    (n.harga - LAG(n.harga) OVER (PARTITION BY n.id_komoditas ORDER BY n.bulan)) AS perubahan_rp,
    ROUND(
        (n.harga - LAG(n.harga) OVER (PARTITION BY n.id_komoditas ORDER BY n.bulan))
        / NULLIF(LAG(n.harga) OVER (PARTITION BY n.id_komoditas ORDER BY n.bulan), 0) * 100,
        2
    ) AS persentase_perubahan
FROM SSBP_HISTORIS_NASIONAL n
JOIN SSBP_KOMODITAS k ON k.id_komoditas = n.id_komoditas;