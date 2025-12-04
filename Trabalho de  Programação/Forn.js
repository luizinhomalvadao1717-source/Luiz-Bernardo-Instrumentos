let fornecedores = [];

function manipulaSubmitFormFor(event) {
    event.preventDefault();

    let iptNome = document.getElementById('Nome');    
    let iptEndereco = document.getElementById('Endereco'); 
    let iptContato = document.getElementById('Contato');
    let iptCnpj = document.getElementById('CNPJ');
   
    let Fornece = {"Nome": iptNome.value,
        "Endereco": iptEndereco.value,
        "Contato":iptContato.value,
        "CNPJ": iptCnpj.value};

    fornecedores.push(Fornece);
    
    console.log(fornecedores);

    desenhaTabelaFornecedores();
}

function desenhaTabelaFornecedores() {
    let corpo = document.getElementById('corpo_tabela');
    corpo.innerHTML = '';
    for (let i = 0; i < fornecedores.length; i++) {
        let linha = document.createElement('tr');
        let celNome = document.createElement('td');
        let celEndereco = document.createElement('td');
        let celContato = document.createElement('td');
        let celCnpj = document.createElement('td');

        celNome.textContent = fornecedores[i].Nome;
        celEndereco.textContent = fornecedores[i].Endereco;
        celContato.textContent = fornecedores[i].Contato;
        celCnpj.textContent = fornecedores[i].CNPJ;

        linha.append(celNome, celEndereco, celContato, celCnpj);
        corpo.append(linha);
    }
}
let formFornecedores = document.getElementById('form_fornecedor');
formFornecedores.addEventListener('submit', manipulaSubmitFormFor);
