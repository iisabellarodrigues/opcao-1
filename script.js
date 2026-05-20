// Dados iniciais
let jogos = ["The Legend of Zelda", "Super Mario Bros", "Minecraft"];

// Função de login
function handleLogin(event) {
    event.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("login-error");

    if (user === "" || pass === "") {
        errorMsg.textContent = "Preencha todos os campos.";
        return;
    }

    if (user === "aluno" && pass === "fiap2025") {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("app-container").classList.remove("hidden");
        renderList();
    } else {
        errorMsg.textContent = "Usuário ou senha inválidos.";
    }
}

// Função para renderizar lista
function renderList() {
    const list = document.getElementById("item-list");
    list.innerHTML = "";

    jogos.forEach((jogo, index) => {
        const li = document.createElement("li");
        li.textContent = jogo;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Editar";
        editBtn.onclick = function() { editItem(index); };

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remover";
        removeBtn.classList.add("remove-btn");
        removeBtn.onclick = function() { removeItem(index); };

        li.appendChild(editBtn);
        li.appendChild(removeBtn);
        list.appendChild(li);
    });
}

// Função para adicionar item ao final
function addItemEnd() {
    const newItem = document.getElementById("new-item").value.trim();
    const errorMsg = document.getElementById("crud-error");

    if (newItem === "") {
        errorMsg.textContent = "O campo não pode estar vazio.";
        return;
    }

    jogos.push(newItem);
    document.getElementById("new-item").value = "";
    errorMsg.textContent = "";
    renderList();
}

// Função para adicionar item ao início
function addItemStart() {
    const newItem = document.getElementById("new-item").value.trim();
    const errorMsg = document.getElementById("crud-error");

    if (newItem === "") {
        errorMsg.textContent = "O campo não pode estar vazio.";
        return;
    }

    jogos.unshift(newItem);
    document.getElementById("new-item").value = "";
    errorMsg.textContent = "";
    renderList();
}

// Função para editar item
function editItem(index) {
    const novoValor = prompt("Editar jogo:", jogos[index]);
    if (novoValor !== null && novoValor.trim() !== "") {
        jogos[index] = novoValor.trim();
        renderList();
    }
}

// Função para remover item
function removeItem(index) {
    jogos.splice(index, 1);
    renderList();
}
