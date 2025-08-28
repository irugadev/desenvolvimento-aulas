
function buscarCep(){

    const rua = document.getElementById("rua")
    const bairro = document.getElementById("bairro")
    const cidade = document.getElementById("cidade")
    const uf = document.getElementById("uf")
    const cep = document.getElementById("cep")
    
    const buscarCep = document.getElementById("buscaCep")       // botao
    const mostraErro = document.getElementById("mostraErro")    //label
    const animacao = document.getElementById("animacao")        // carregamento

    // Adicionar um ouvinte ao botao
    buscarCep.addEventListener("click", async function() {

        const cepDigitado = cep.value
        let cepApenasNumeros = cepDigitado.replace("-", "")     // Remove o hifen(caracteres especiais)
        
        // console.log(cepApenasNumeros)

        // Limpar os campos dos dados
        mostraErro.innerHTML = ""
        rua.value = ""
        bairro.value = ""
        cidade.value = ""
        uf.value = ""
       

        // Tratamento de erros
        try{

            // Faz a requisiçao e recebe uma resposta
            // const resposta = await fetch("https://viacep.com.br/ws/" + cepApenasNumeros + "/json/") Modelo Antigo
            const resposta = await fetch(`https://viacep.com.br/ws/${cepApenasNumeros}/json/`)         // Modelo Atual
            

            // Converte a resposta em um objeto Javasript
            const data = await resposta.json()

            //console.log(data.logradouro)
            if (data.erro) {
                mostraErro.innerHTML = "CEP inexistente"
                mostraErro.style.color = "red"
            }
            else {

                rua.value = data.logradouro
                bairro.value = data.bairro
                cidade.value = data.localidade
                uf.value = data.estado    
            }
    }
        catch (error){

            mostraErro.innerHTML = "Erro ao consultar o CEP: " + error
        }

    })

}
buscarCep()