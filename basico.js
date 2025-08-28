// Comentários em Javascript
// alert("Olá mundo")

/*
nomes de arquivos: kebab-case (conceitos-basicos.js)
Variáveis, constantes, objetos e funções: camelCase (nomeDoFuncionario)
Classes e métodos: PascalCase (MinhaClasse)
*/

// Uso de variáveis
const nome = "João da Silva Júnior"    // Não pode mudar o valor
let idade = 23                  // Pode mudar o valor
let cidade = "Limeira"
estado = "SP"                   // Forma antiga. Não use mais
var bairro = "Centro"           // Forma antiga
idade = 56
// nome = "Luis"                // Isto causaria um erro
const situacao = true

console.log(nome)
console.log("Olá, " + nome + " Você mora em " + cidade) // forma tradicional
console.log(`Olá, ${nome} Você mora em ${cidade}`) // template string

// Uso de array (listas)
const frutasFrescas = ["Laranja","Limão","Banana","Uva","Manga","Maça","Tomate"]
const numeros = []      // array vazio

console.log(frutasFrescas[6])

// Repetição onde o código será executada para cada item da lista
frutasFrescas.forEach(fruta => {
    console.log(fruta)
})


const minhaFuncao = function () {
    console.log("Esta é a função minhaFuncao.")
}
// Chamando a função minhaFuncao
minhaFuncao()



const somar = function (n1,n2, n3) {
    return n1 + n2 + n3
}

const resultado = somar(10, 20, 30)
console.log(`O resultado da soma é: ${resultado}`)
