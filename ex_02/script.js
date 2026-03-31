document.getElementById('btnTecnologia').addEventListener('click', function(){
    let listaTecnologia = document.getElementById('tecnologias').children.length;
    document.getElementById('resposta').value = listaTecnologia;
})