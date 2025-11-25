let entradas = 0;
let saidas = 0;

function atualizar() {
    document.getElementById('entradas').innerText = entradas;
    document.getElementById('saidas').innerText = saidas;
    document.getElementById('saldo').innerText = entradas - saidas;
}

function adicionar() {
    let nome = document.getElementById('nome').value;
    let valor = Number(document.getElementById('valor').value);
    let tipo = document.getElementById('tipo').value;

    if (!nome || !valor) return;

    let lista = document.getElementById('lista');
    let item = document.createElement('li');
    item.innerText = nome + " - " + valor + " (" + tipo + ")";
    lista.appendChild(item);

    if (tipo === 'entrada') entradas += valor;
    else saidas += valor;

    atualizar();
}
