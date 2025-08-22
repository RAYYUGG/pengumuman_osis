const express = require("express");
const cors = require("cors");

const path = require("path");

const pesertaRoutes = require("./routes/pesertaRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Daftarkan routes
app.use("/api", pesertaRoutes);
app.use(express.static(path.join(__dirname, "../public")));

app.listen(PORT, () => {
  console.log(`✅ API berjalan di http://localhost:${PORT}`);
});
