const PesertaModel = require("../models/pesertamodel");

function cekPeserta(req, res) {
  const nama = req.query.nama;
  if (!nama) {
    return res.status(400).json({ message: "Masukkan nama" });
  }

  const hasil = PesertaModel.findPesertaByName(nama);

  if (hasil) {
    res.json({ nama: hasil.nama, status: hasil.status });
  } else {
    res.status(404).json({ message: "Nama tidak ditemukan" });
  }
}

module.exports = { cekPeserta };
