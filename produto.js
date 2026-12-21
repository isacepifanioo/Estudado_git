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

class User {
    produtos = [];

    setProduct(produto) {
        this.produtos.push(produto)
    }
}

const prod1 = new Produto('notebook', 2400);
const prod2 = new Produto('celular', 1200);
const prod3 = new Produto('fone', 150);
const user1 = new User()
user1.setProduct(prod1)
user1.setProduct(prod2)
user1.setProduct(prod3)