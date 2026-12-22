class Produto {
    id
    nome
    price = 3000
    estoque

    constructor() {
        console.log("adicionado para o segundo commit.")
    }

    getNome() {
        return this.name;
    }

    getPrice() {
        return this.price;
    }

    getEstoque() {
        return this.estoque;
    }
}

const prod1 = new Produto('alterado meu sajbsnapsn a', 2400);
const prod2 = new Produto('celular', 1200);
const prod3 = new Produto('fone', 150);