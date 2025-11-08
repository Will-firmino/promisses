document.getElementById("buscar-btn").addEventListener('click', () => {
    
    const cepDigitado = document.getElementById('cep-input').value;
    if(cepDigitado) {
        buscarCep(cepDigitado);
    } else {
        document.getElementById('erro-cep').textContent = "Por favor, digite um CEP.";
    }

})

async function buscarCep(cep) {

    const logradouroCep = document.getElementById('logradouro');
    const bairroCep = document.getElementById('bairro');
    const cidadeCep = document.getElementById('cidade');
    const ufCep = document.getElementById('uf');
    const dddCep = document.getElementById('ddd');
    const erroCep = document.getElementById('erro-cep');

    logradouroCep.textContent = "";
    bairroCep.textContent = "";
    cidadeCep.textContent = "";
    ufCep.textContent = "";
    dddCep.textContent = "";
    erroCep.textContent = "";

    try {
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const response = await fetch(url); 
        const data = await response.json();

        if(data.erro) {
            erroCep.textContent = "CEP não encontrado ou inválido!";
            return;
        }

        logradouroCep.textContent = data.logradouro;
        bairroCep.textContent = data.bairro;
        cidadeCep.textContent = data.localidade;
        ufCep.textContent = data.uf;
        dddCep.textContent = data.ddd;     
    } catch(error) {
        erroCep.textContent = "Houve um erro ao tentar buscar o CEP";
    }
}