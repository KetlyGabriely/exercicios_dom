document.getElementById('btnCriar').addEventListener('click', function(){
    let novaTecnologia = document.getElementById('adicionarTecnologia').value;
    let novoItem = document.createElement('li');

    novoItem.textContent = novaTecnologia;

    document.getElementById("lista").appendChild(novoItem);
})