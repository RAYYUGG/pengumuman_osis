const express = require("express");
const router = express.Router();
const pesertaController = require("../controllers/pesertaController");

// GET /api/cek?nama=...
router.get("/cek", pesertaController.cekPeserta);

module.exports = router;
