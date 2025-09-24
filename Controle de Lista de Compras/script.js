let inputProduto = document.getElementById("produto");
let lista = document.getElementById("lista");
let compradosEl = document.getElementById("comprados");
let faltandoEl = document.getElementById("faltando");

function atualizarStatus() {
    let itens = lista.querySelectorAll("li");
    let comprados = lista.querySelectorAll(".concluida").length;
    let faltando = itens.length - comprados;

    compradosEl.innerText = comprados;
    faltandoEl.innerText = faltando;
}

document.getElementById("btnAdicionar").addEventListener("click", () => {
    let produto = inputProduto.value.trim();

    if (produto === "") {
        alert("Não foi adicionado nenhum produto!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = produto;

    li.addEventListener("click", () => {
        li.classList.toggle("concluida");
        atualizarStatus();
    });

    let btnRemover = document.createElement("span");
    btnRemover.innerText = "X";
    btnRemover.classList.add("btnRemover");
    btnRemover.addEventListener("click", (event) => {
        event.stopPropagation();
        li.remove();
        atualizarStatus();
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);

    inputProduto.value = "";
    atualizarStatus();
});

document.getElementById("btnLimpar").addEventListener("click", () => {
    lista.innerHTML = "";
    atualizarStatus();
});