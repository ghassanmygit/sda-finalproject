SELECT 
    asal.komoditas,
    asal.periode_kode,
    asal.provinsi AS node_asal,
    asal.harga AS harga_asal,
    tujuan.provinsi AS node_tujuan,
    tujuan.harga AS harga_tujuan,
    (tujuan.harga - asal.harga) AS selisih_rp,
    ABS(tujuan.harga - asal.harga) AS bobot_jarak_harga
FROM SSBP_V_PROVINSI asal
JOIN SSBP_V_PROVINSI tujuan 
  ON asal.komoditas    = tujuan.komoditas
 AND asal.periode_kode = tujuan.periode_kode
 AND asal.provinsi    != tujuan.provinsi
WHERE LOWER(asal.provinsi)  = LOWER(NVL(:asal, 'DKI Jakarta'))
  AND LOWER(asal.komoditas) = LOWER(NVL(:komoditas, 'Beras Kualitas Medium I'))
  AND asal.periode_kode     = NVL(:bulan, '2026-09')
ORDER BY bobot_jarak_harga ASC