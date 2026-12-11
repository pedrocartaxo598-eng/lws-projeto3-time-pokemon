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