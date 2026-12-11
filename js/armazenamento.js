let itens = carregarItens();

function salvarItens(itens) {
    try {
        localStorage.setItem("itens", JSON.stringify(itens));
    } catch (erro) {
        mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
    }
}

function carregarItens() {
    try {
        const texto = localStorage.getItem("itens");
        if (!texto) {
            return structuredClone(ITENS_INICIAIS);
        }
        const dados = JSON.parse(texto);
        return Array.isArray(dados) ? dados : structuredClone(ITENS_INICIAIS);
    } catch (erro) {
        return structuredClone(ITENS_INICIAIS);
    }
}
