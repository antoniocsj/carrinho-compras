let valorTotal = 0;
limpar();

document.addEventListener('DOMContentLoaded', () => {
    let valorTotalSpan = document.getElementById('valor-total');
    valorTotal = parseFloat(valorTotalSpan.textContent.substring(2));
    console.log(`valor total inicial = ${valorTotal}`);
});

function adicionar() {
    let produtoSelect = document.getElementById('produto');

    let produto = produtoSelect.value;
    // Verificar se o produto selecionado é válido
    if (!produto || produto.trim() === "") {
        alert("Selecione um produto válido.");
        return;
    }

    let splits = produtoSelect.value.split('-');

    let produtoNome = splits[0].trim();
    console.log(produtoNome);

    let produtoPreco = parseFloat(splits[1].trim().substring(2));
    console.log(produtoPreco);

    let quantidadeInput = document.getElementById('quantidade');
    let produtoQuantidade = parseInt(quantidadeInput.value);

    if (isNaN(produtoQuantidade) || produtoQuantidade <= 0) {
        alert('Erro! Quantidade inválida.');
        return;
    }

    console.log(produtoQuantidade);
    quantidadeInput.value = '';

    let listaProdutosSection = document.getElementById('lista-produtos');
    const section = document.createElement('section');
    section.classList.add('carrinho__produtos__produto');
    section.innerHTML = `<span class="texto-azul">${produtoQuantidade}x</span> ${produtoNome} <span class="texto-azul">R$${produtoQuantidade * produtoPreco}</span>`;
    listaProdutosSection.appendChild(section);
    
    valorTotal += produtoQuantidade * produtoPreco;
    let valorTotalSpan = document.getElementById('valor-total');
    valorTotalSpan.textContent = `R$${valorTotal}`;
}

function limpar() {
    valorTotal = 0;
    let valorTotalSpan = document.getElementById('valor-total');
    valorTotalSpan.textContent = `R$ ${valorTotal}`;

    let listaProdutosSection = document.getElementById('lista-produtos');
    listaProdutosSection.innerHTML = '';

    let quantidadeInput = document.getElementById('quantidade');
    quantidadeInput.value = '';
}
