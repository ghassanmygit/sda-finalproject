const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const hargaRoutes = require("./routes/hargaRoutes");
app.use("/api/harga", hargaRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({
    message: "API Analisis Harga Bahan Pokok Berjalan",
  });
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
