const readline = require('readline/promises');
const {stdin: input, stdout: output} = require('process');
const { error } = require('console');

class Fornecedor{
    #razaoSocial;
    #cnpj;
    constructor(razaoSocial,cnpj){
        this.#razaoSocial = razaoSocial;
        this.#cnpj = cnpj;
    }
    
    get razaoSocial(){
        return this.#razaoSocial;
    }
    get cnpj(){
        return this.#cnpj;
    }
}
class Produto{
    #nome;
    #precoUnitario;
    #quantidade;
    #fornecedor;
    constructor(nome,precoUnitario,quantidade,fornecedor){
    if (new.target === Produto) {
      throw new Error("A classe 'Produto' não pode ser instanciada diretamente.");
    }
    if (!(fornecedor instanceof Fornecedor)) {
      throw new TypeError("O atributo 'fornecedor' deve ser uma instância de Fornecedor.");
    }
        this.#nome = nome;
        this.#precoUnitario = precoUnitario;
        this.#quantidade = quantidade;
        this.#fornecedor = fornecedor;
    }
    
    get nome(){
        return this.#nome;
    }
    get precoUnitario(){
        return this.#precoUnitario;
    }
    get quantidade(){
        return this.#quantidade;
    }
    set quantidade(valor){
        if(typeof valor !== "number"|| Number.isNaN(valor) || valor < 0){
            throw new TypeError("ERRO\nVALOR DIGITADO É INVÁLIDO"); 
        }
        this.#quantidade = valor;
    }
    get fornecedor(){
        return this.#fornecedor;
    }
    
    exibirDetalhes(){
        throw new Error("O método deve ser implementado pela subclasse.");
    }
    calcularTotalDeItens(){
        const valorTotal = this.#precoUnitario * this.#quantidade;
        return valorTotal.toFixed(2);
    }
}
class Eletronico extends Produto{
    #mesesGarantia;
    constructor(nome, precoUnitario,quantidade,fornecedor,mesesGarantia){
        super(nome, precoUnitario,quantidade,fornecedor);
        this.#mesesGarantia = mesesGarantia;
    }
    get mesesGarantia(){
        return this.#mesesGarantia;
    }
    set mesesGarantia(valor){
        if(typeof valor !== "number"|| Number.isNaN(valor) || valor <= 0 && valor > 12){
            throw new TypeError("ERRO\nVALOR DIGITADO É INVÁLIDO");
        }
        this.#mesesGarantia = valor;
    }
    exibirDetalhes(){
        console.log("||EXIBINDO DETALHES DO PRODUTO||");
        console.log(`=>Nome do Produto: ${this.nome} <=`);
        console.log(`=>Quantidade no carrinho: ${this.quantidade} Unidade(s) <=`);
        console.log(`=>Preço da unidade: R$${this.precoUnitario} <=`);
        console.log(`=>Preço Total: R$${super.calcularTotalDeItens()} <=`);
        console.log(`=>Meses de Garantia: ${this.mesesGarantia} Meses <=`);
        console.log(`=>Fornecedor: ${this.fornecedor.razaoSocial} <=\n`)
    }
}
class Vestuario extends Produto{
    #tamanho;
    constructor(nome, precoUnitario,quantidade,fornecedor,tamanho){
        super(nome, precoUnitario,quantidade,fornecedor);
        this.#tamanho = tamanho;
    }
    get tamanho(){
        return this.#tamanho;
    }
    set tamanho(etiqueta){
        if(typeof etiqueta !== "string" && etiqueta ==! "P" || etiqueta ==! "M" || etiqueta ==! "G" || etiqueta ==! "GG"){
            throw new TypeError("ERRO\nTAMANHO DIGITADO É INVÁLIDO");
        }
        this.#tamanho = etiqueta;
    }
    exibirDetalhes(){
        console.log("||EXIBINDO DETALHES DO PRODUTO||");
        console.log(`=>Nome do Produto: ${this.nome} <=`);
        console.log(`=>Quantidade no carrinho: ${this.quantidade} Unidade(s) <=`);
        console.log(`=>Preço da unidade: R$${this.precoUnitario} <=`);
        console.log(`=>Preço Total: R$${super.calcularTotalDeItens()} <=`);
        console.log(`=>Tamanho: '${this.tamanho}' <=`);
        console.log(`=>Fornecedor: ${this.fornecedor.razaoSocial} <=\n`)
    }
}
class Alimento extends Produto{
    #dataValidade;
    constructor(nome, precoUnitario,quantidade,fornecedor,dataValidade){
        super(nome, precoUnitario,quantidade,fornecedor);
        this.#dataValidade = dataValidade;
    }
    get dataValidade(){
        return this.#dataValidade;
    }
    set dataValidade(data){
        if(typeof data !== "string"){
            throw new TypeError("ERRO\nVALOR DIGITADO É INVÁLIDO");
        }
    }
    exibirDetalhes(){
        console.log("||EXIBINDO DETALHES DO PRODUTO||");
        console.log(`=>Nome do Produto: ${this.nome} <=`);
        console.log(`=>Quantidade no carrinho: ${this.quantidade} Unidade(s) <=`);
        console.log(`=>Preço da unidade: R$${this.precoUnitario} <=`);
        console.log(`=>Preço Total: R$${super.calcularTotalDeItens()} <=`);
        console.log(`=>Data de validade: ${this.dataValidade} <=`);
        console.log(`=>Fornecedor: ${this.fornecedor.razaoSocial} <=\n`)
    }
}
class Outro extends Produto{
    constructor(nome, precoUnitario,quantidade,fornecedor){
        super(nome, precoUnitario,quantidade,fornecedor);
    }
    exibirDetalhes(){
        console.log("||EXIBINDO DETALHES DO PRODUTO||");
        console.log(`=>Nome do Produto: ${this.nome} <=`);
        console.log(`=>Quantidade no carrinho: ${this.quantidade} Unidade(s) <=`);
        console.log(`=>Preço da unidade: R$${this.precoUnitario} <=`);
        console.log(`=>Preço Total: R$${super.calcularTotalDeItens()} <=`);
        console.log(`=>Fornecedor: ${this.fornecedor.razaoSocial} <=\n`)
    }
}
async function main(){
    const r1 = readline.createInterface({input, output});
    
    const techCorp = new Fornecedor("Tech Corp","55.110.202/5669-32");
    const modasBrasil = new Fornecedor("Modas Brasil","50.123.120/9359-39");
    const agroVitta = new Fornecedor("Agro Vitta","25.225.252/5223-23");
    const outros = new Fornecedor("Outro","**.***.***/****-**")
    
    const item = await r1.question('Quantidade de itens no carrinho: ');
    const itens = parseInt(item);

    const carrinho = [];
     
    while (carrinho.length < itens) {
        const nome = (await r1.question('\nNome do produto: ')).toUpperCase();
        const precoUnitario = await r1.question('Preço da unidade: R$');
        const quantidade = await r1.question('Quantidade de itens: ');
        const produto = (await r1.question('Esse produto é um Eletrônico/Roupa/Alimento/Outro\nDigite:\n1 - Eletrônico\n2 - Roupa\n3 - Alimento\n4 - Outro\n')).toUpperCase();
        const preco = parseFloat(precoUnitario.replace(",","."));
        const qtd = parseInt(quantidade);
        const product = parseInt(produto)

        if (preco <= 0 || qtd <= 0) {
            console.log("\n|| VALOR INVÁLIDO!!! ||");
            console.log("|| POR FAVOR PREENCHA AS INFORMAÇÕES NOVAMENTE!!! ||");
        }
        if (product <= 0 || product > 4 ) {
            console.log("\n|| VALOR INVÁLIDO!!! ||");
            console.log("|| POR FAVOR PREENCHA AS INFORMAÇÕES NOVAMENTE!!! ||");
        }

        if (nome === "" || Number.isNaN(product)) {
            console.log("\n|| ERRO!!! ||\n|| AS INFORMAÇÕES SOBRE O PRODUTO ESTÃO INCOMPLETAS!!! ||");
            console.log("|| POR FAVOR PREENCHA AS INFORMAÇÕES NOVAMENTE!!! ||");

        }
        else if (product === 1 && preco > 0 && qtd > 0) {
            const mesesGarantia = await r1.question('Meses de garantia: ');
            const meses = parseInt(mesesGarantia);
            carrinho.push(new Eletronico(nome,preco,qtd,techCorp,meses));
        }
        else if (product === 2 && preco > 0 && qtd > 0) {
            const tamanho = (await r1.question('Tamanho da peça de roupa: ')).toUpperCase();
            if(tamanho === "P" || tamanho === "M" || tamanho === "G" || tamanho === "GG"){
                carrinho.push(new Vestuario(nome,preco,qtd,modasBrasil,tamanho));
            }
        }
        else if (product === 3 && preco > 0 && qtd > 0) {
            const dataValidade = await r1.question('Data de validade(DD/MM/AAAA): ');
            carrinho.push(new Alimento(nome,preco,qtd,agroVitta,dataValidade));
        }
        else if (product === 4 && preco > 0 && qtd > 0) {
            carrinho.push(new Outro(nome,preco,qtd,outros));
        }
    }

    if (itens <= 0) {
        console.log(`\n||NÃO HÁ ITEMS NO CARRINHO DE COMPRAS ||`);
    }
    else{
    console.log(`\n|| CARRINHO DE COMPRAS (${carrinho.length} PRODUTO(S) NO CARRINHO) ||`);
    const busca = (await r1.question('Digite o nome do item que deseja buscar: ')).toUpperCase();
    const itemEncontrado = carrinho.find(produto => produto.nome.toUpperCase() === busca);

    if (!itemEncontrado || busca === "") {
        console.log("\n|| PRODUTO NÃO ENCONTRADO ||");
        console.log(`O produto ${busca} não foi encontrado dentro do carrinho.`);
    }else{
        console.log("\n|| RESULTADO DA BUSCA ||")
        itemEncontrado.exibirDetalhes();
    }
    }

    r1.close();
}
main();