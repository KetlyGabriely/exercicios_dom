document.getElementById('btnLista').addEventListener('click', function(){
    var itensLista = document.getElementsByTagName('li');
    var texto = [];

    for (var i=0; i < itensLista.length; i++){
        texto.push(itensLista[i].textContent);
    }

    document.getElementById('resposta').value = texto.join (' , ');
})