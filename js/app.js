function criarCard(item) {
    const fragmento = cardPokemon.content.cloneNode(true);
    const card = fragmento.querySelector("article");

    card.dataset.id = item.id;
    card.dataset.categoria = item.tipo;
    card.classList.toggle("card--marcado", Boolean(item.favorito));

    card.querySelector(".titulo-pokemon").textContent = item.nome;
    card.querySelector(".tipo-pokemon").textContent = item.tipo;
    card.querySelector(".nivel-pokemon").textContent = `Nível ${item.nivel}`;

    if (item.dex) {
        card.querySelector(".numero-pokedex").textContent =
            `Nº ${String(item.dex).padStart(3, "0")}`;

        const imagem = card.querySelector("img");
        const reserva = card.querySelector(".sem-sprite");
        imagem.addEventListener("load", () => {
            imagem.hidden = false;
            reserva.hidden = true;
        }, { once: true });
        imagem.src =
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/${item.dex}.png`;
    }

    const acoes = card.querySelector(".acoes-card");
    acoes.prepend(criarBotao(
        item.favorito ? "★ Favorito" : "☆ Favoritar",
        "alternar",
        "btn-favorito"
    ));

    return card;
}
