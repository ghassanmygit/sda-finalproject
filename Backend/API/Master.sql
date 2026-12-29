SELECT id_provinsi AS kode, nama_provinsi AS label
FROM SSBP_PROVINSI
WHERE LOWER(:tipe) = 'provinsi'
UNION ALL
SELECT id_komoditas AS kode, nama_komoditas AS label
FROM SSBP_KOMODITAS
WHERE LOWER(:tipe) = 'komoditas'
UNION ALL
SELECT ROWNUM AS kode, label FROM (
    SELECT DISTINCT 
        TO_CHAR(bulan, 'YYYY-MM') AS kode_urut,
        TO_CHAR(bulan, 'FMMonth YYYY', 'NLS_DATE_LANGUAGE=INDONESIAN') AS label
    FROM SSBP_HISTORIS_PROVINSI
    ORDER BY kode_urut DESC
)
WHERE LOWER(:tipe) = 'periode'