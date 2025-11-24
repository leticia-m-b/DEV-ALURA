const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector(".search-input");
let dados = [];

// Função para carregar os dados do JSON apenas uma vez
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (const dado of dadosParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = ` 
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba Mais!</a>`;
        cardContainer.appendChild(article);
    }

}

// Carrega os dados assim que a página é aberta
carregarDados();
