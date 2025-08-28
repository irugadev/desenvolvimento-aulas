
// Criar um objeto em Javascript
// é nescessario utilizar "chaves" para objetos

const pessoa = {
    nome: "Joao",
    cpf: "337.584.987-14",
    idade: 34,
    salario: 2450.89,
    status: true,
    habilidades: ["HTML", "CSS", "Javascript"],
    endereco: {
        rua: "Quadros Sobrinho",
        numero: "1",
        bairro: "Centro",
        cidade: "Limeira",
        cep: "13451-189",
        uf: "SP"
    }
}

// Modelo de array
const carros = ["fusca", "brasilia", "belina", "corcel"]

// console.log(carros[2])
// console.log(pessoa.habilidades)

// Chamada assincrona de uma Api
async function lerContato(){

    try{
        // funçao "fetch" usada para fazer requisiçao (request / response)
        const resposta = await fetch("http://limeiraweb.com.br/api/contato/14")
        
        // Tratar a resposta, a linha abaixo transforma o corpo da requisiçao em objeto Javascript (JSON)
        const dados = await resposta.json()
        //console.log(dados)

        // Tratamento para corrigir o termo no elemento "sexo"
        dados.sexo =  corrigirTextoSexo (dados.sexo)

        document.getElementById("nome").innerHTML = `Nome: <strong> ${dados.nome} </strong>`
        document.getElementById("celular").innerHTML = `Celular: <strong> ${dados.celular} </strong>`
        document.getElementById("email").innerHTML = `Email: <strong> ${dados.email} </strong>`
        document.getElementById("sexo").innerHTML = `Sexo: <strong> ${dados.sexo} </strong>`
        document.getElementById("idade").innerHTML = `Idade: <strong> ${dados.idade} </strong>`

    }
    catch (error){
        console.log("Nao foi possivel obter o dados do contato:", error)
    }
}
lerContato()

async function lerContatos() {
    try {
        const resposta = await fetch("http://limeiraweb.com.br/api/contato")
        if (!resposta.ok){
            throw new Error("Nao foi possivel acessar a API")
        }

        const dados = await resposta.json()
        //console.log(dados)

        // Identificad o atributo "linhas" e cria um obj local chamado "tabela"
        let tabela = document.getElementById("linhas")

        dados.forEach(objeto => {
          //console.log(objeto.nome)
          
        // Tratamento para corrigir o termo no elemento "sexo"
        objeto.sexo = corrigirTextoSexo (objeto.sexo)

          let novaLinha = tabela.insertRow()
          novaLinha.insertCell(0).innerHTML = objeto.nome
          novaLinha.insertCell(1).innerHTML = objeto.celular
          novaLinha.insertCell(2).innerHTML = objeto.email

        let capitalizeSexo = novaLinha.insertCell(3)
        capitalizeSexo.innerHTML = objeto.sexo
        capitalizeSexo.style.textTransform = "capitalize"
            if (objeto.sexo == "Feminino") {
                capitalizeSexo.style.color = "#950014"
            } else {
                capitalizeSexo.style.color = "#124587"
            }
           

          //novaLinha.insertCell(3).innerHTML = objeto.sexo
          novaLinha.insertCell(4).innerHTML = objeto.idade
          
        })
    }

    catch(error){
        console.log("Erro: ", error)
    }
}

lerContatos()

// Funçao criada para corrigir o texto apresentado no campo "sexo"
const corrigirTextoSexo  = (texto) => {
    
        if (texto.toLowerCase () == "m"){
            texto = "Masculino"
        }
        else if (texto.toLowerCase() == "f"){
            texto = "Feminino"
        }

        return texto
}
