class Pilha {
    constructor() {
        this.elementos = [];
    }

    empilhar(elemento) {
        this.elementos[this.elementos.length] = elemento;
    }

    desempilhar() {
        const elementoDesempilhado = this.elementos[this.elementos.length-1]
        this.elementos = this.elementos.slice(0, this.elementos.length-1);
        return elementoDesempilhado;
    }

    estaVazia() {
        return this.elementos.length == 0;
    }

    tamanho() {
        return this.elementos.length;
    }
}

const minhaPilha = new Pilha();
minhaPilha.empilhar("A");
minhaPilha.empilhar("B");
minhaPilha.empilhar("C");
console.log("Minha pilha atual: ", minhaPilha.elementos);
console.log("elemento desempilhado: ", minhaPilha.desempilhar());
console.log("Minha pilha atual: ", minhaPilha.elementos);
console.log("Tamanho da pilha: ", minhaPilha.tamanho());
console.log("Esta vazia? ", minhaPilha.estaVazia());