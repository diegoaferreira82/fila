class Musica {
    constructor() {
        this.listaReproducao = [];
    }

    adicionarMusicaListaReproducao(musica) {
        this.listaReproducao[this.listaReproducao.length] = musica
    }

    reproduzirMusicaListaReproducao() {
        const musica = this.listaReproducao[0];
        this.listaReproducao = this.listaReproducao.slice(1, this.listaReproducao.length);
        return musica;
    }

    tamanhoListaReproducao() {
        return this.listaReproducao.length;
    }

    listaReproducaoEstaVazia() {
        return this.listaReproducao.length == 0;
    }
}

const musica = new Musica();
musica.adicionarMusicaListaReproducao("Musica 01, da artista 01");
musica.adicionarMusicaListaReproducao("Musica 02, do artista 02");
console.log("Tamanho atual da lista: ", musica.tamanhoListaReproducao());
console.log("Reproduzindo musica: ", musica.reproduzirMusicaListaReproducao());
console.log("Tamanho atual da fila: ", musica.tamanhoListaReproducao());
