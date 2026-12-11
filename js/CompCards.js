
// Exibe mensagens para o usuário
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// Cria botões reutilizáveis
function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.dataset.acao = acao;
    botao.className = classe;

    return botao;
}

// Cria um card para cada Pokémon
function criarCard(item) {
    const card = document.createElement("article");

    card.className = "card";
    card.dataset.id = item.id;
    card.dataset.categoria = item.tipo;

    // Nome do Pokémon
    const nome = document.createElement("h3");
    nome.textContent = item.nome;

    // Informações do Pokémon
    const informacoes = document.createElement("p");
    informacoes.textContent =
        `Apelido: ${item.apelido} | Tipo: ${item.tipo} | Nível: ${item.nivel}`;

    // Botão de favorito
    const botaoFavorito = criarBotao(
        item.favorito ? "★ Favorito" : "☆ Favoritar",
        "alternar",
        "btn-favorito"
    );

    // Botão de remover
    const botaoRemover = criarBotao(
        "Remover",
        "remover",
        "btn-remover"
    );

    // Destaca o card quando for favorito
    card.classList.toggle("card--marcado", item.favorito);

    // Adiciona os elementos ao card
    card.append(
        nome,
        informacoes,
        botaoFavorito,
        botaoRemover
    );

    return card;
}

// Renderiza todos os Pokémon na tela
function renderizar(dados) {
    lista.replaceChildren();

    dados.forEach(item => {
        const card = criarCard(item);
        lista.appendChild(card);
    });

    aplicarFiltros();
}
