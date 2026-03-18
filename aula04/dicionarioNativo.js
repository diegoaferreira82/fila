const meuDicionario = {};
meuDicionario["nome"] = "Erick";
meuDicionario["aulas"] = ["Filas", "Listas", "Pilhas"];
meuDicionario["ano"] = 2025;
//console.log(meuDicionario);

meuDicionario["ano"] = 1925;
//console.log(meuDicionario);

const meuMapa = new Map();
meuMapa.set("nome", "Erick");
meuMapa.set("aulas", ["Filas", "Listas", "Pilhas"]);
meuMapa.set("ano", 2025);
//console.log(meuMapa);

console.log(meuMapa.entries());
console.log(meuMapa.values());