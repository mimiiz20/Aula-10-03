//SEQUÊNCIA DE FUBONNACI
// Versão que trava: quando o número for muito grande;

/*
function fibonnaci (n){
    if (n <= 1){
        return n
    }
    return fibonnaci (n - 1) + fibonnaci ( n - 2)
}

n = 45
console.log (`O ${n}º termo da sequência de Fibonnaci é ${fibonnaci(n)}`)
*/

// Versão que funciona: números que vão até 10.000
/*
function fibonnaci(n){
    if (n == 0) return 0
    if (n == 1) return 1
    let anterior = 0
    let atual = 1

    for (let i = 2; i <= n; i++){
        let proximo = anterior + atual
        anterior = atual
        atual = proximo
    }
    return atual
}

n = 40
console.log (`O ${n}º termo da sequência de Fibonnaci é ${fibonnaci(n)}`)
*/

// VARIÁVEIS
const sapatos = ["Tênis", "Sapato","Sandalia"]
const roupas = ["Camiseta","Camisa","Casaco","Saia"]

function gerarLooks(listaRoupas, listaSapatos){
    let combinacoes = []
    for (let roupa of listaRoupas){
        for (let sapato of listaSapatos){
            combinacoes.push (`${roupa} com ${sapato}`)
        }
    }
    return combinacoes
}

const meusLooks = gerarLooks(roupas,sapatos)
console.log (`\nTotal: ${meusLooks.length} combinacões`)
meusLooks.forEach(look => console.log (look))