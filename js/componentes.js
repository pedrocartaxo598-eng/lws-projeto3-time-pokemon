let editando = null;

function mostrarMensagem(texto, tipo) {
    if (!mensagem) return;
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.dataset.acao = acao;
    botao.className = classe;
    return botao;
}

function encerrarEdicao() {
    editando = null;
    formCadastro.reset();
    tituloCadastro.textContent = "Novo Pokémon";
    descricaoCadastro.textContent = "Preencha os dados para adicionar um Pokémon ao time.";
    btnAdicionar.textContent = "＋ Adicionar ao time";
    btnCancelar.hidden = true;
}

function preencherTipos() {
    tipo.replaceChildren(new Option("Selecione um tipo", ""));
    filtro.replaceChildren(new Option("Todos os tipos", ""));
    TIPOS.forEach(opcao => {
        tipo.add(new Option(opcao, opcao));
        filtro.add(new Option(opcao, opcao));
    });
}

preencherTipos();

formCadastro.addEventListener("submit", evento => {
    evento.preventDefault();

    const nomeDigitado = nome.value.trim();
    if (!nomeDigitado) {
        nome.setCustomValidity("Digite um nome para o Pokémon.");
        nome.reportValidity();
        return;
    }

    const original = ITENS_INICIAIS.find(item =>
        item.nome.localeCompare(nomeDigitado, "pt-BR", { sensitivity: "base" }) === 0
    );
    const dados = {
        nome: nomeDigitado,
        tipo: tipo.value,
        nivel: Number(nivel.value),
        apelido: original?.apelido ?? nomeDigitado,
        favorito: editando === null ? false : (itens.find(item => item.id === editando)?.favorito ?? false),
        dex: original?.dex ?? null
    };

    if (editando === null) {
        const id = itens.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;
        itens.push({ id, ...dados });
    } else {
        itens = itens.map(item => item.id === editando ? { ...item, ...dados } : item);
    }

    salvarItens(itens);
    encerrarEdicao();
    renderizar(itens);
});

lista.addEventListener("click", evento => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const card = botao.closest("[data-id]");
    if (!card) return;

    const id = Number(card.dataset.id);
    const pokemon = itens.find(item => item.id === id);
    if (!pokemon) return;

    if (botao.dataset.acao === "remover") {
        if (!confirm(`Remover ${pokemon.nome} do time?`)) return;
        itens = itens.filter(item => item.id !== id);
        if (editando === id) encerrarEdicao();
    } else if (botao.dataset.acao === "alternar") {
        pokemon.favorito = !pokemon.favorito;
    } else if (botao.dataset.acao === "editar") {
        editando = id;
        nome.value = pokemon.nome;
        nome.setCustomValidity("");
        tipo.value = pokemon.tipo;
        nivel.value = pokemon.nivel;
        tituloCadastro.textContent = "Editar Pokémon";
        descricaoCadastro.textContent = "Altere os dados e salve as mudanças.";
        btnAdicionar.textContent = "Salvar alterações";
        btnCancelar.hidden = false;
        nome.focus();
        return;
    }

    salvarItens(itens);
    renderizar(itens);
});

nome.addEventListener("input", () => nome.setCustomValidity(""));
btnCancelar.addEventListener("click", () => {
    encerrarEdicao();
    nome.focus();
});

function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    botaoTema.textContent = tema === "escuro" ? "☀ Tema claro" : "☾ Tema escuro";
}

botaoTema.addEventListener("click", () => {
    const tema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    aplicarTema(tema);
    try {
        localStorage.setItem("poketime-tema", tema);
    } catch {
        mostrarMensagem("Não foi possível salvar o tema.", "erro");
    }
});

let temaInicial = "claro";
try {
    temaInicial = localStorage.getItem("poketime-tema") === "escuro" ? "escuro" : "claro";
} catch {
    temaInicial = "claro";
}

aplicarTema(temaInicial);
