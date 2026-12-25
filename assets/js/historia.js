// ==================================
// TRANSIÇÃO PARA A SURPRESA FINAL
// ==================================

const btnSurpresaFinal = document.getElementById("btnSurpresaFinal");

const telaFinal = document.getElementById("telaCarregamentoFinal");

const fraseFinal = document.getElementById("fraseLoadingFinal");

const progressoFinal = document.getElementById("progressoFinal");

btnSurpresaFinal.addEventListener("click", function () {

    // Mostra a tela de carregamento
    telaFinal.classList.remove("escondida");

    // Frases da transição
    const frases = [
        "Preparando sua última surpresa...",
        "Reunindo todo o carinho desses momentos...",
        "Preparando algo muito especial...",
        "Quase chegando ao final...",
        "Agora é hora de descobrir sua surpresa! ❤️"
    ];

    let contador = 0;

    fraseFinal.textContent = frases[0];

    const intervalo = setInterval(function () {

        contador++;

        if (contador < frases.length) {

            fraseFinal.textContent = frases[contador];

            progressoFinal.style.width =
                (contador + 1) * 20 + "%";

        } else {

            clearInterval(intervalo);

            window.location.href = "./surpresa.html";

        }

    }, 1300);

});