function lerItens() {
    try {
        const dados = JSON.parse(localStorage.getItem("poketime-time"));
        return Array.isArray(dados) ? dados : ITENS_INICIAIS.map(item => ({ ...item }));
    } catch {
        return ITENS_INICIAIS.map(item => ({ ...item }));
    }
}

function salvarItens(dados) {
    try {
        localStorage.setItem("poketime-time", JSON.stringify(dados));
    } catch {
        mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
    }
}