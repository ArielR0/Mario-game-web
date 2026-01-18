const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreElement = document.querySelector('.score');
const gameOverScreen = document.querySelector('.game-over-screen');

let score = 0;
let isDead = false;

const jump = () => {
    if (isDead) return;
    
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    // Pega a altura atual do Mario (converte de string "10px" para número 10)
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Lógica de colisão
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        isDead = true;

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        // Troca imagem para morte (mude o caminho se necessário)
        mario.src = './images/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        gameOverScreen.style.display = 'block';

        clearInterval(loop);
    } else if (!isDead) {
        // Aumenta a pontuação devagar
        score++;
        scoreElement.innerHTML = `Pontos: ${Math.floor(score / 10)}`;
    }

}, 10);

const restartGame = () => {
    location.reload(); // Maneira mais simples de reiniciar tudo
}

document.addEventListener('keydown', jump);
document.addEventListener('touchstart', jump); // Suporte para Celular