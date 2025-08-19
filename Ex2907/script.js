class Game{
   constructor() {
    this.opitions.Count = 4; //Representa o múmero padrão das cores
    this.colors = []; // Um ARRAY p/ armazenar as cores geradas
    this.correctColor = null; //A cor que deve ser adivinhada
    this.score = 0; // Pontuação do jogador
    this.round = 1; //Rodada atual

   }

// Gerar cor hexadecimal aleatória 
generateRandomColor() {
    const letters = '0123456789ABCDEF' //As letras e números usados para simbolizar as cores
    let color = '#' // Toda cor deve começar com # 
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];  // O for é usado para calcular e sortear as cores para o jogador
    }
    return color; // Retorna uma cor 
}

// Iniciar nova rodada de jogo
 startNewRound() {
    this.colors = []; //Array que limpa o campo e começa nova rodada
    for ( let i = 0; i < this.optionsCount; i++) {  // Usado para gerar as novas cores
        this.colors.push(this.generateRandomColor());
    }

    this.crrectColor = this.colors[Math.floor(Math.random() * this.optionsCount )]; // Conta que a cor generada é a correta 

      this.round++; // Incrementa a rodada 

 }

}

// Selecionar elementos interativos
const scoreElement = document.getElementById('score');
const roundElement = document.getElementById('round');
const colorCodeElement = document.getElementById('color-code');
const optionsContainer  = document.getElementById('opitions-container');
const feedbackElement = document.getElementById('feedback');
const startButton = document.getElementById('startButton');
const resetButton = document.getElementById('reset-buton');

// Instância do jogo
const Game = new Game();

// Reinderizar jogo
function renderGame() {
    //Atualizar placar de rodada
    scoreElement.textContent = game.score;
    roundElement.textContent = game.round;
    colorCodeElement.textContent = game.correctColor;

    // Limpar container de opções
    opitionsContainer.innerHTML = '';

    //Criar opções de cores
    game.colors.forEach(color => {
        const colorDiv =  document.createElement('div');
        colorDiv.classList.add('color-option');
        colorDiv.style.backgroundColor = color;
        colorDiv.dataset.color = color; //armazena a cor do dataset
        opitionsContainer.appendChild(ColorDiv);
    });
}

//Listener p/ botão iniciar nova rodada
opitionsContainer.addEventListener('click', (event) => {
    if(event.target.classList.contains('color-opition')){
        const selectedColor = event.target.dataset.color;
        if(selectedColor === game.correctColor){
            feedbackElement.textContent = 'Correto!';
            game.score++; //Incrementa a pontuação
        } else{
            feedbackElement.textContent = 'Incorreto';
        }

        renderGame(); // Atualiza a tela após a escolha
    }
});
    
