let cadastrados = [];

function manipulaSubmitFormCad(event) {
    event.preventDefault();

    let iptNome = document.getElementById('Nome');    
    let iptIdade = document.getElementById('Idade'); 
    let iptContato = document.getElementById('Contato');
    let iptNivel = document.getElementById('Nivel');
   
    let Cadtr = {"Nome": iptNome.value,
        "Idade": iptIdade.value,
        "Contato":iptContato.value,
        "Nivel": iptNivel.value};

    cadastrados.push(Cadtr);
    
    console.log(cadastrados);

    desenhaTabelaCadastrados();
}

function desenhaTabelaCadastrados() {
    let corpo = document.getElementById('corpo_tabela');
    corpo.innerHTML = '';
    for (let i = 0; i < cadastrados.length; i++) {
        let linha = document.createElement('tr');
        let celNome = document.createElement('td');
        let celIdade = document.createElement('td');
        let celContato = document.createElement('td');
        let celNivel = document.createElement('td');

        celNome.textContent = cadastrados[i].Nome;
        celIdade.textContent = cadastrados[i].Idade;
        celContato.textContent = cadastrados[i].Contato;
        celNivel.textContent = cadastrados[i].Nivel;

        linha.append(celNome, celIdade, celContato, celNivel);
        corpo.append(linha);
    }
}
let formCadastrados = document.getElementById('form_clientes');
formCadastrados.addEventListener('submit', manipulaSubmitFormCad);
