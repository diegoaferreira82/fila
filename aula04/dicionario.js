class Dicionario {
    constructor() {
        this.chaves = [];
        this.valores = [];
    }

    definir(chave, valor) {
        if (this.chaves.indexOf(chave) > -1) {
            const p = this.chaves.indexOf(chave);
            this.valores[p] = valor;
        } else {        
            this.chaves.push(chave);
            this.valores.push(valor);
        }
    }

    obter(chave) {
        const p = this.chaves.indexOf(chave);
        if (p < 0) {
            return null;
        }
        return this.valores[p];
    }

    remover(chave) {
        const p = this.chaves.indexOf(chave);
        if (p < 0) {
            return null;
        }
        this.chaves.splice(p, 1);
        this.valores.splice(p, 1);
    }

    contem(chave) {
        return (this.chaves.indexOf(chave) >= 0);
    }

    chavesDoDicionario() {
        return this.chaves;
    }
}


const meuDicionario = new Dicionario();
meuDicionario.definir("nome", "Erick");
meuDicionario.definir("aulas", ["fila", "lista", "pilha"]);
meuDicionario.definir("ano", 2025);

console.log(meuDicionario.obter("aulas"));
console.log(meuDicionario.obter("ano"));

console.log(meuDicionario.obter("endereco"));


console.log(meuDicionario.chavesDoDicionario());