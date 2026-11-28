const botaoTema = document.getElementById("btn-tema");

// Recuperar o tema salvo
if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("dark-mode");
    botaoTema.textContent = "☀️ Modo claro";
    botaoTema.setAttribute("aria-pressed", "true");
}

// Alternar o tema
botaoTema.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        botaoTema.textContent = "☀️ Modo claro";
        botaoTema.setAttribute("aria-pressed", "true");
        localStorage.setItem("tema", "escuro");

    } else {

        botaoTema.textContent = "🌙 Modo escuro";
        botaoTema.setAttribute("aria-pressed", "false");
        localStorage.setItem("tema", "claro");
    }
});