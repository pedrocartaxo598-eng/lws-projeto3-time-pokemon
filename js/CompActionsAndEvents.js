
// Evento de clique para favoritar ou remover Pokémon
lista.addEventListener("click", function(event) {

    // Descobre se o clique aconteceu em um botão
    const botao = event.target.closest("button");

    if (!botao) return;

    // Encontra o card do Pokémon correspondente
    const card = botao.closest(".card");

    if (!card) return;

    // Obtém o ID do Pokémon
    const id = Number(card.dataset.id);

    // Descobre qual ação foi solicitada
    const acao = botao.dataset.acao;

    if (acao === "remover") {

        // Remove o Pokémon do array
        itens = itens.filter(item => item.id !== id);

    } else if (acao === "alternar") {

        // Encontra o Pokémon e inverte seu estado de favorito
        const pokemon = itens.find(item => item.id === id);

        if (pokemon) {
            pokemon.favorito = !pokemon.favorito;
        }
    }

    // Salva as alterações e atualiza os cards
    salvarItens(itens);
    renderizar(itens);
});
