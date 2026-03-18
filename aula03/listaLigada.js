class Node {
    constructor(valor, proximo) {
        this.valor = valor;
        this.proximo = proximo;
    }

    setValor(valor) {
        this.valor = valor;
    }

    getValor() {
        return this.valor;
    }

    setProximo(proximo) {
        this.proximo = proximo;
    }

    getProximo() {
        return this.proximo;
    }
}

const nodeA = new Node("A", null);
const nodeC = new Node("C", null);
const nodeD = new Node("D", null);

nodeA.setProximo(nodeC);
console.log(nodeA);
nodeC.setProximo(nodeD);
console.log(nodeC);

console.log(nodeA);

const nodeB = new Node("B", null);
nodeB.setProximo(nodeC);
nodeA.setProximo(nodeB);

console.log(nodeA);