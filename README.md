## Test Game

Um mini jogo de tabuleiro para dois jogadores, jogado no navegador. A cada turno, o jogador atual lança o dado e avança até que alguém chegue à última casa.

### Funcionalidades
- Dois jogadores com peças coloridas distintas
- Botão de iniciar partida e botão de jogar dado
- Indicação de vez do jogador atual
- Ações do jogo como mensagens temporárias (toasts)
- Verificação de vitória e reinício de partida
- Layout leve e sem rolagem da página

### Como jogar
1. Digite os nomes dos dois jogadores.
2. Clique em “Jogar” para iniciar.
3. Use o mesmo botão "Jogar" para avançar os turnos.
4. Vence quem alcançar a última casa do tabuleiro.

### Executando o projeto
Abra o arquivo `index.html` no navegador.
- Windows: clique duas vezes em `index.html` ou arraste para o navegador.

### Estrutura
- `index.html`: marcação do tabuleiro e controles
- `style.css`: estilos visuais
- `code.js`: lógica do jogo (turnos, movimentação, vitória)

### Personalização
- Cores das peças: altere `.token--p1` e `.token--p2` em `style.css`
- Tamanho das células: ajuste `td { width/height }` em `style.css`
- Duração das mensagens: ajuste o tempo do `setTimeout` no JS

### Roadmap sugerido
- Casas especiais (avançar/voltar/início)
- Animação de movimento das peças
- Placar e histórico de partidas

### Roadmap sugerido
- Fiz esse mini game com a intenção de trerinar conceitos básicos de lógicas usadas no dia a dia
---