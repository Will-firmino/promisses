async function buscarCep(cep) {
    console.log(` Buscando dados para o CEP: ${cep}...`);

    try {
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const response = await fetch(url);
        const data = await response.json();

        if(data.erro) {
            console.error("CEP não encontrado ou inválido!");
            return;
        }

        console.log(" --- ✅ Endereço encontrado --- ");
        console.log("Logradouro: ", data.logradouro);
        console.log("Bairro: ", data.bairro);
        console.log("Cidade: ", data.localidade);
        console.log("Estado (UF): ", data.uf);
        console.log("DDD: ", data.ddd);
        console.log("---------------------------------");

    } catch(error) {
        console.error("Houve um erro ao tentar buscar o CEP", error);
    }
}

buscarCep("22451240");