const formulario = document.getElementById("form-tarefa");
const input = document.getElementById("nova-tarefa");
const lista = document.querySelector(".lista-tarefas");

const mensagemErro = document.getElementById("mensagem-erro");
const botaoAdicionar = document.getElementById("btn-adicionar");
const spinner = document.getElementById("spinner");
const textoBotao = document.getElementById("texto-botao");

// RODADA 4 - LocalStorage

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Salvar tarefas no navegador
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Exibir uma tarefa na tela
function exibirTarefa(valor, situacao) {
    const tarefa = document.createElement("li");
    tarefa.classList.add("tarefa");

    const nome = document.createElement("span");
    nome.textContent = valor;

    const status = document.createElement("span");
    status.classList.add(situacao);

    status.textContent = situacao === "concluida"
        ? "Concluída"
        : "Pendente";

    tarefa.appendChild(nome);
    tarefa.appendChild(status);

    lista.appendChild(tarefa);
}

// Recuperar tarefas salvas ao abrir a página
tarefas.forEach(function(tarefa) {
    exibirTarefa(tarefa.nome, tarefa.status);
});

// Formulário
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const valor = input.value.trim();

    // Validação
    if (valor === "") {
        mensagemErro.textContent = "Digite uma tarefa antes de adicionar!";
        input.classList.add("campo-invalido");
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
    }

    mensagemErro.textContent = "";
    input.classList.remove("campo-invalido");
    input.removeAttribute("aria-invalid");

    // Ativar loading
    spinner.hidden = false;
    textoBotao.textContent = "Adicionando...";
    botaoAdicionar.disabled = true;
    input.disabled = true;

    setTimeout(function() {

        const novaTarefa = {
            nome: valor,
            status: "pendente"
        };

        // Adicionar ao array
        tarefas.push(novaTarefa);

        // Salvar no localStorage
        salvarTarefas();

        // Exibir na tela
        exibirTarefa(novaTarefa.nome, novaTarefa.status);

        input.value = "";

        // Desativar loading
        spinner.hidden = true;
        textoBotao.textContent = "Adicionar";
        botaoAdicionar.disabled = false;
        input.disabled = false;

        input.focus();

    }, 1000);
});

input.addEventListener("input", function() {
    mensagemErro.textContent = "";
    input.classList.remove("campo-invalido");
    input.removeAttribute("aria-invalid");
});