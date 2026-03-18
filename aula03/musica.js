class NodeMusica {
    constructor(nome, proxima) {
        this.nome = nome
        this.proxima = proxima
    }

    setNome(nome) {
        this.nome = nome; 
    }

    getNome() {
        return this.nome;
    }

    setProxima(proxima) {
        this.proxima = proxima;
    }

    getProxima() {
        return this.proxima;
    }
}


class AppMusica {
    constructor() {
        this.listaReproducao = [];
        this.listaMusicasReproduzidas = [];
        this.playlistMusicaInicial = null;
    }

    adicionarMusicaNaPlaylist(musica, musicaAnterior) {
        if (this.playlistMusicaInicial == null) {
            this.playlistMusicaInicial = musica;
        }
        if (this.playlistMusicaInicial != null && this.playlistMusicaInicial.getProxima() == null) {
            this.playlistMusicaInicial.setProxima(musica);
        }

        let musicaInicial = this.playlistMusicaInicial;
        while (musicaInicial != null) {
            if (musicaInicial == musicaAnterior) {
                musica.setProxima(musicaInicial.getProxima());
                musicaAnterior.setProxima(musica);
                break;
            }
            if (musicaInicial.getProxima() == null) {
                musicaInicial.setProxima(musica);
                break;
            }
            musicaInicial = musicaInicial.getProxima();            
        }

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
