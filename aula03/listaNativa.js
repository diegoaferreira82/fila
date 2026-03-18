const listaMusicas = [];
listaMusicas.push("Música Sertaneja");
listaMusicas.unshift("Música Pop");
listaMusicas.unshift("Música Eletrônica");
console.log(listaMusicas);

const posicaoMusicaPop = listaMusicas.indexOf("Música Pop");
console.log(posicaoMusicaPop);

listaMusicas.splice(posicaoMusicaPop, 0, "Música Rock");
console.log(listaMusicas);