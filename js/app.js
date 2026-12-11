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

function renderizarLista(dados) {
    lista.replaceChildren();
    dados.forEach(item => lista.appendChild(criarCard(item)));
}

function aplicarFiltros() {
    const textoBusca = busca.value.trim().toLowerCase()
        .normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const tipoFiltro = filtro.value;

    const visiveis = itens.filter(item => {
        const nomeNormalizado = item.nome.toLowerCase().normalize("NFD")
            .replace(/\p{Diacritic}/gu, "");
        return nomeNormalizado.includes(textoBusca)
            && (!tipoFiltro || item.tipo === tipoFiltro);
    });

    totalPokemon.textContent = String(itens.length).padStart(2, "0");
    textoNota.textContent = !visiveis.length
        ? (itens.length ? "Nenhum Pokémon corresponde à busca." : "Seu time ainda está vazio.")
        : textoBusca || tipoFiltro
            ? `Exibindo ${visiveis.length} de ${itens.length} Pokémon.`
            : itens.length === 1
                ? "1 Pokémon cadastrado no seu time."
                : `${itens.length} Pokémon cadastrados no seu time.`;

    renderizarLista(visiveis);
}

function renderizar(dados) {
    itens = Array.isArray(dados) ? dados : itens;
    aplicarFiltros();
}

busca.addEventListener("input", aplicarFiltros);
filtro.addEventListener("change", aplicarFiltros);

renderizar(itens);
darBoasVindas()