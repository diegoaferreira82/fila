class Fila {
    constructor() {
        this.elementos = [];
    }

    enfileirar(elemento) {
        this.elementos[this.elementos.length] = elemento;
    }

    retirar() {
        if (this.elementos.length == 0) {
            return null;
        }
        const elementoARetornar = this.elementos[0];
        this.elementos = this.elementos.slice(1, this.elementos.length);
        return elementoARetornar;
    }

    estaVazia() {
        const vazia = this.elementos.length == 0;
        return vazia;
    }

    tamanho() {
        return this.elementos.length;
    }

}

const minhaFila = new Fila();
minhaFila.enfileirar(1);
minhaFila.enfileirar(2);
minhaFila.enfileirar(3);
const itemRetirado = minhaFila.retirar();
console.log("item retirado: " , itemRetirado);
minhaFila.enfileirar(4);
console.log(minhaFila.elementos);
const itemRetiradoNovo = minhaFila.retirar();
console.log("item retirado novo:", itemRetiradoNovo);
console.log(minhaFila.elementos);

console.log("a fila está vazia? ", minhaFila.estaVazia());
console.log("tamanho atual da fila: ", minhaFila.tamanho());