
const botaoDesconto = document.getElementById("calcular-btn")
//const resultado  = document.querySelector("#resultado")

botaoDesconto.addEventListener("click", function() {

    const valor = document.getElementById("valor-produto").value
    const percentual = document.getElementById("percentual-desconto").value

    if (isNaN(valor)|| isNaN(percentual) || valor <=0 || percentual > 100){
        resultado.innerHTML = "Dados Incorretos, Tente Novamente"
        resultado.style.color = "red"
        return
    }
    const valorDesconto = valor - (valor / 100 * percentual)

    resultado.innerHTML = `O Valor com Desconto é R$ ${valorDesconto.toFixed(2)}`
})

