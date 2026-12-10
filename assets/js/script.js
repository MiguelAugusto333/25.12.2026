
/* ================================
CHUVA DE EMOJIS
================================ */

const chuvaEmojis = document.getElementById("chuva-emojis");

const emojis = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💌",
    "✨",
    "♡",
    "🎀"
];

function criarEmojis() {

    for (let i = 0; i < 35; i++) {

        const emoji = document.createElement("span");

        emoji.classList.add("emoji");

        // Escolhe um emoji aleatório
        emoji.innerText = emojis[
            Math.floor(Math.random() * emojis.length)
        ];

        // Posição horizontal aleatória
        emoji.style.left = Math.random() * 100 + "%";

        // Tamanho aleatório
        emoji.style.fontSize = (Math.random() * 18 + 12) + "px";

        // Velocidade aleatória
        emoji.style.animationDuration = (Math.random() * 8 + 6) + "s";

        // Atraso aleatório
        emoji.style.animationDelay = (Math.random() * 10) + "s";

        chuvaEmojis.appendChild(emoji);

    }
}
criarEmojis();
/* ================================
   ELEMENTOS DAS TELAS
================================ */
const telaInicial = document.getElementById("telaInicial");
const telaCarregamento = document.getElementById("telaCarregamento");
const telaPrincipal = document.getElementById("telaPrincipal");
const btnSurpresa = document.getElementById("btnSurpresa");
const fraseLoading = document.getElementById("fraseLoading");
const progresso = document.getElementById("progresso");
/* ================================
    FRASES DO CARREGAMENTO
================================ */
const frases = [
    "Preparando uma pequena surpresa...",
    "Reunindo algumas lembranças especiais...",
    "Relembrando como tudo começou...",
    "Organizando alguns momentos inesquecíveis...",
    "Quase tudo pronto... ❤️"
];
/* ================================
    ABRIR A SURPRESA
================================ */
btnSurpresa.addEventListener("click", iniciarSurpresa);


function iniciarSurpresa() {
    // Esconde a tela inicial
    telaInicial.classList.add("escondida");
    // Mostra a tela de carregamento
    telaCarregamento.classList.remove("escondida");
    let contador = 0;
    fraseLoading.innerText = frases[0];
    const intervalo = setInterval(() => {
        contador++;
        if (contador < frases.length) {
            fraseLoading.innerText = frases[contador];
            progresso.style.width =
                ((contador + 1) / frases.length) * 100 + "%";
        } else {
            clearInterval(intervalo);
            setTimeout(() => {
                // Vai para outra página depois do carregamento
                window.location.href = "./historia.html";
            }, 1200);
        }
    }, 1300);
}
