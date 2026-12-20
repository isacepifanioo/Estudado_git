class Produto {
    id
    nome
    price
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
}

const prod1 = new Produto('notebook', 2400);