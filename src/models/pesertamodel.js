const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/data.json");

function getAllPeserta() {
  const raw = fs.readFileSync(filePath);
  return JSON.parse(raw);
}

function findPesertaByName(nama) {
  const peserta = getAllPeserta();
  return peserta.find(p => p.nama.toLowerCase() === nama.toLowerCase());
}

module.exports = { getAllPeserta, findPesertaByName };
