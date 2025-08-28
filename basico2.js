
const parImpar = () => {

    for (let contador = 1; contador < 100; contador++) {
        const resto = contador % 2

        if (resto == 0) {
            console.log("O número " + contador + " é par")
        } else {
            console.log("O número " + contador + " é ímpar")
        }

        // resto == 0
        // ? console.log("O número " + contador + " é par")
        // : console.log("O número " + contador + " é ímpar")
    }

}
parImpar()

function saudacao(hora){
    let saudacao = ""
    if (hora >= 0 && hora < 12) {
        saudacao = "Bom dia"
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde"
    } else {
        saudacao = "Boa noite"
    }
    console.log(saudacao)
}
saudacao()
