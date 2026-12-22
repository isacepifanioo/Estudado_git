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