class Conjunto {
    constructor() {
        this.elementos = [];
    }

    adicionar(elemento) {
        if (this.elementos.indexOf(elemento) > -1) {
            return;
        }
        this.elementos.push(elemento);
    }

    remover(elemento) {
        if (this.elementos.indexOf(elemento) < 0) {
            return;
        }
        this.elementos.splice(this.elementos.indexOf(elemento), 1);
    }

    contem(elemento) {
        return this.elementos.indexOf(elemento) > -1;
    }

    todos() {
        return this.elementos;
    }
}

const salaDeAula = new Conjunto();
salaDeAula.adicionar("João Silva");
salaDeAula.adicionar("Maria Miranda");
salaDeAula.adicionar("Pedro Antônio");
console.log(salaDeAula.todos());

salaDeAula.adicionar("Pedro Antônio");
console.log(salaDeAula.todos());

salaDeAula.adicionar("Maria Silva");
console.log(salaDeAula.todos());