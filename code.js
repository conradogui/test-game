const tabela = document.querySelector("table")
const inputJogadorUm = document.getElementById("first-player")
const inputJogadorDois = document.getElementById("second-player")

const vez = document.getElementById("vez")
const start = document.getElementById("beggin")
const diceImg = document.getElementById("dice-img")

// estado do jogo
let jogoIniciado = false
let jogadorAtual = 1

//sequenciaem ordem
const dados = []
for(let i = 0; i < tabela.rows.length; i++) {
    const linha = tabela.rows[i]
    for(let x = 0; x < linha.cells.length; x++) {
        const celula = linha.cells[x]
        dados.push(celula)
    }
}

const arrDireita = []
for(let i = 2; i < 19; i++) {
    if(i % 2 === 0) {
        arrDireita.push(dados[i])
    }
}
arrDireita.reverse()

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

// ações do jogo
const acoes = [
    { acao: "Avance 3 casas", casas: 3 },
    { acao: "Retorne 2 casas", casas: -2 },
    { acao: "Avance 1 casa", casas: 1 },
    { acao: "Retorne 4 casas", casas: -4 },
    { acao: "Retorne ao início", casas: "inicio" }
]

//gera um numero aleatorio de 1 a 6
const dado = () => {
    return Math.floor(Math.random() * 6) + 1
}

//atualiza a imagem do dado
const atualizarDado = (numero) => {
    const diceNames = {
        1: "one",
        2: "two",
        3: "three",
        4: "four",
        5: "five",
        6: "six"
    }
    diceImg.src = `assets/dice-six-faces-${diceNames[numero]}.png`
}

//definir status do usuário (em qual casa ele ta, pontuação, etc)
const user1 = {
    nome: "Jogador 1",
    posicao: 0
}
const user2 = {
    nome: "Jogador 2",
    posicao: 0
}

// helpers de UI
const limparTabuleiro = () => {
	for(let i = 0; i < arrEmOrdem.length; i++) {
		const celula = arrEmOrdem[i]
		celula.innerHTML = ""
	}
}

//define uma classe para cada jogador e os diferencia
const criarToken = (jogadorId) => {
	const span = document.createElement("span")
	span.className = `token token--${jogadorId === 1 ? "p1" : "p2"}`
	span.textContent = jogadorId === 1 ? `${user1.nome}` : `${user2.nome}`
	return span
}

const atualizarTabuleiro = () => {
	limparTabuleiro()
	const indiceP1 = user1.posicao
	const indiceP2 = user2.posicao
	if(indiceP1 === indiceP2 && arrEmOrdem[indiceP1]) {
		const stack = document.createElement("div")
		stack.className = "stack"
		stack.appendChild(criarToken(1))
		stack.appendChild(criarToken(2))
		arrEmOrdem[indiceP1].appendChild(stack)
		return
	}
	if(arrEmOrdem[indiceP1]) {
		arrEmOrdem[indiceP1].appendChild(criarToken(1))
	}
	if(arrEmOrdem[indiceP2]) {
		arrEmOrdem[indiceP2].appendChild(criarToken(2))
	}
}

const atualizarVez = () => {
    const nome = jogadorAtual === 1 ? user1.nome : user2.nome
    vez.textContent = `É a vez de ${nome}`
}

const verificarVitoria = () => {
    const ultimaCasaIndex = arrEmOrdem.length - 1
    if(user1.posicao > ultimaCasaIndex) {
        user1.posicao = ultimaCasaIndex
        atualizarTabuleiro()
        alert(`${user1.nome} venceu!`)
        reiniciarJogo()
        return true
    }
    if(user2.posicao > ultimaCasaIndex) {
        user2.posicao = ultimaCasaIndex
        atualizarTabuleiro()
        alert(`${user2.nome} venceu!`)
        reiniciarJogo()
        return true
    }
    return false
}

const reiniciarJogo = () => {
    jogoIniciado = false
    jogadorAtual = 1
    user1.posicao = 0
    user2.posicao = 0
    atualizarTabuleiro()
    vez.textContent = "Preencha os nomes e clique em Começar"
    start.textContent = "Começar"
}

const jogarTurno = () => {
    if(!jogoIniciado) return
    const valorDado = dado()
    atualizarDado(valorDado)
    const jogador = jogadorAtual === 1 ? user1 : user2
    jogador.posicao += valorDado

    if(jogador.posicao < 0) jogador.posicao = 0
    atualizarTabuleiro()
    if(verificarVitoria()) return

    // alternar vez
    jogadorAtual = jogadorAtual === 1 ? 2 : 1
    atualizarVez()
}


// fluxo: preencher nomes -> clicar começar -> botão passa a jogar o turno
const startGame = () => {
    start.addEventListener("click", () => {
        if(!jogoIniciado) {
            if(inputJogadorUm.value === "" || inputJogadorDois.value === "") {
                alert("Preencha os campos antes de começar")
                return
            }
            user1.nome = inputJogadorUm.value
            user2.nome = inputJogadorDois.value
            jogoIniciado = true
            jogadorAtual = 1
            user1.posicao = 0
            user2.posicao = 0
            atualizarTabuleiro()
            atualizarVez()
            start.textContent = "Jogar"
            return
        }
        // ja iniciado: executar um turno
        jogarTurno()
    })
}
startGame()