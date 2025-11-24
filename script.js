let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("input");
let data= [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (data.length === 0) {
        let resposta = await fetch("dados.json");
        data = await resposta.json();
    }

    let termoBusca = inputBusca.value.toLowerCase();

    let dadosFiltrados = data.filter(item => {
        return item.nome.toLowerCase().includes(termoBusca) || 
               item.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(data) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    for (let dado of data) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais sobre...</a>
        `
        cardContainer.appendChild(article);
    
    }
}