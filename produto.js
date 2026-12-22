class Produto {
    id
    nome
    price = 2800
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

class User {
    nome
    idade
    cnpj
    produtos = [];

    constructor(nome, idade, cnpj) {
        this.nome = nome;
        this.idade = idade;
        this.cnpj = cnpj;
    }

    setProduct(produto) {
        this.produtos.push(produto)
    }

    showProduct() {
        this.produtos.forEach(element => {
            console.log(element)
        });
    }
}

const prod1 = new Produto('notebook', 2400);
const prod2 = new Produto('celular', 1200);
const prod3 = new Produto('fone', 150);
const user1 = new User("Joao", 25, "111.111.111.11")
user1.setProduct(prod1)
user1.setProduct(prod2)
user1.setProduct(prod3)


function nadaAverSoTeste() {
    console.log("Ola mundo")
}