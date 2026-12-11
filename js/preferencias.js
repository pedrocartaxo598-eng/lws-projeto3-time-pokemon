function lerCookie(nome) {
    const par = document.cookie
        .split("; ")
        .find((item) => item.startsWith(`${nome}=`));
    return par ? par.split("=")[1] : null;
}

function gravarCookie(nome, valor, dias) {
    const segundos = dias * 24 * 60 * 60;
    document.cookie = `${nome}=${valor}; max-age=${segundos}; path=/`;
}

function aplicarPreferencias(tema) {
    document.documentElement.dataset.tema = tema;
    botaoTema.textContent = tema === "escuro" ? "☀ Tema claro" : "☾ Tema escuro";
}

function darBoasVindas() {
    const ultima = lerCookie("ultimaVisita");
    let texto = "Bem-vindo(a) ao PokéTime! Esta é a sua primeira visita.";

    if (ultima) {
        const data = new Date(Number(ultima));
        if (!isNaN(data)) {
            texto = `Bem-vindo(a) de volta! Última visita: ${data.toLocaleDateString("pt-BR")}.`;
        }
    }

    boasVindas.textContent = texto;
    gravarCookie("ultimaVisita", Date.now(), 30);
}