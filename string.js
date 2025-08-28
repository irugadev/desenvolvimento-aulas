function trabalharComString(texto){

    // Contar a quantidade de caracteres
    const totalCaracteres = texto.length               // propriedade

    // Conversão de caixa
    const maiusculas = texto.toUpperCase()              // método

    // Texto em letras minúscula

    // Contar a quantidade de palavras - split() e length


    return `
    Quantidade de caracteres: ${totalCaracteres} <br>
    Maiúsculas: ${maiusculas}
    `
}

/*
1 - Entrada
2 - Processasmento
3 - Saída
*/

// Primeiro: Obter os insumos necessários
const textoDigitado = document.getElementById("texto")
const botao = document.getElementById("btnProcessar")
const mostrarResultado = document.getElementById("mostrar-resultado")

botao.addEventListener("click", () => {

    // Processamento
    const resultado = trabalharComString(textoDigitado.value)

    // Saída
    mostrarResultado.innerHTML = resultado
})


