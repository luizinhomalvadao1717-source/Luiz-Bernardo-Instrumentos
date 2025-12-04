let instrumentos = [];

function manipulaSubmitFormInst(event) {
    event.preventDefault();

    let iptNome = document.getElementById('Nome');    
    let iptMarca = document.getElementById('Marca'); 
    let iptCategoria = document.getElementById('Categoria');
    let iptAcessorio = document.getElementById('Acessorio');
   
    let Prod = {"Nome": iptNome.value,
        "Marca": iptMarca.value,
        "Categoria":iptCategoria.value,
        "Acessorio": iptAcessorio.value};

    instrumentos.push(Prod);
    
    console.log(instrumentos);

    desenhaTabelaInstrumentos();
}

function desenhaTabelaInstrumentos() {
    let corpo = document.getElementById('corpo_tabela');
    corpo.innerHTML = '';
    for (let i = 0; i < instrumentos.length; i++) {
        let linha = document.createElement('tr');
        let celNome = document.createElement('td');
        let celMarca = document.createElement('td');
        let celCategoria = document.createElement('td');
        let celAcessorio = document.createElement('td');

        celNome.textContent = instrumentos[i].Nome;
        celMarca.textContent = instrumentos[i].Marca;
        celCategoria.textContent = instrumentos[i].Categoria;
        celAcessorio.textContent = instrumentos[i].Acessorio;

        linha.append(celNome, celMarca, celCategoria, celAcessorio);
        corpo.append(linha);
    }
}
let formProdutos = document.getElementById('form_instrumento');
formProdutos.addEventListener('submit', manipulaSubmitFormInst);
