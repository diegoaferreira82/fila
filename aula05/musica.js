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

class AppMusica {
    constructor() {
        this.listaReproducao = [];
        this.listaMusicasReproduzidas = [];
        this.playlistMusicaInicial = null;
        this.minhasPlaylists = new Dicionario();
        this.minhasFavoritas = new Conjunto();
    }

    adicionarMusicaFavorita(musica) {
        this.minhasFavoritas.adicionar(musica);
    }

    verMinhasMusicasFavoritas() {
        return this.minhasFavoritas.todos();
    }

    adicionarPlaylist(nome, listaMusicas) {
        this.minhasPlaylists.definir(nome, listaMusicas);        
    }

    removerPlaylist(nome) {
        this.minhasPlaylists.remover(nome);
    }

    buscarPlaylist(nome) {        
        return this.minhasPlaylists.obter(nome);
    }

    mostrarNomesDasPlaylists() {
        return this.minhasPlaylists.chavesDoDicionario();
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

appMusica.adicionarMusicaFavorita("Minha música favorita");
appMusica.adicionarMusicaFavorita("Minha música mais favorita ainda");
console.log(appMusica.verMinhasMusicasFavoritas());

appMusica.adicionarMusicaFavorita("Minha música mais favorita ainda");
console.log(appMusica.verMinhasMusicasFavoritas());