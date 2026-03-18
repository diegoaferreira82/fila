class AppMusica {
    constructor() {
        this.listaReproducao = [];
        this.listaMusicasReproduzidas = [];
    }

    adicionarMusicaListaReproducao(musica) {
        this.listaReproducao[this.listaReproducao.length] = musica
    }

    reproduzirMusicaListaReproducao() {
        const musicaReproduzida = this.listaReproducao[0];
        this.listaReproducao = this.listaReproducao.slice(1, this.listaReproducao.length);
        this.listaMusicasReproduzidas[this.listaMusicasReproduzidas.length] = musicaReproduzida;
        return musicaReproduzida;
    }

    tamanhoListaReproducao() {
        return this.listaReproducao.length;
    }

    listaReproducaoEstaVazia() {
        return this.listaReproducao.length == 0;
    }

    musicaRecentementeReproduzida() {
        const musicaRecentementeReproduzida = this.listaMusicasReproduzidas[this.listaMusicasReproduzidas.length-1];
        this.listaMusicasReproduzidas = this.listaMusicasReproduzidas.slice(0, this.listaMusicasReproduzidas-1);
        return musicaRecentementeReproduzida;
    }
}

const appMusica = new AppMusica();
appMusica.adicionarMusicaListaReproducao("Musica 01, da artista 01");
appMusica.adicionarMusicaListaReproducao("Musica 02, do artista 02");
console.log("Tamanho atual da lista: ", appMusica.tamanhoListaReproducao());
console.log("Reproduzindo musica: ", appMusica.reproduzirMusicaListaReproducao());
console.log("Tamanho atual da fila: ", appMusica.tamanhoListaReproducao());
console.log("Musica mais recente a ser reproduzida: ", appMusica.musicaRecentementeReproduzida());
appMusica.adicionarMusicaListaReproducao("Musica 09, do artista 09");
console.log("Reproduzindo musica: ", appMusica.reproduzirMusicaListaReproducao());
console.log("Musica mais recente a ser reproduzida: ", appMusica.musicaRecentementeReproduzida());
