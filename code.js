const tabela = document.querySelector("table")
const dados = []
for(let i = 0; i < tabela.rows.length; i++) {
    const linha = tabela.rows[i]
    for(let x = 0; x < linha.cells.length; x++) {
        const celula = linha.cells[x]
        dados.push(celula)
    }
}

//em algum objeto pode conter voltar ao inicio
const acoes = [
    {acao: "Avance 3 casas", casas: 3},
    {acao: "Retorne 2 casas", casas: 3},
    {acao: "Avance 1 casas", casas: 3},
    {acao: "Retore 4 casas", casas: 3},
    {acao: "Retore ao inicio", casas: "implementar função"},

]

//deixando sequencia do tabuleiro em ordem
const arrDireita = []
for(let i = 2; i < 19; i++) {
    if(i % 2 === 0) {
        arrDireita.push(dados[i])
    }
}

const arrMeio = []
for(let i = 19; i < 31; i++) {
    arrMeio.push(dados[i])
}

const arrEsquerda = []
for(let i = 3 ; i < 18; i++) {
    if(i % 2 !== 0) {
        arrEsquerda.push(dados[i])
    }
}
const arrEmOrdem = []
arrEmOrdem.push(...arrEsquerda, ...arrMeio, ...arrDireita)

//função de jogar o dado que gera um numero aleatorio de 1 a 6
const dado = () => {
    for(let i = 1; i < 7; i++) {
        const aleatorio = Math.floor(Math.random() * 6) + 1
        return aleatorio
    }
}

//definir status do usuário (em qual casa ele ta, pontuação, etc)

//fazer função de avançar
//fazer função de retornar
//fazer função de retornar para a primeira casa