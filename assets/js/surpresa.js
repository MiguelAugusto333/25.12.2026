// ==================================
// CONFIGURAÇÃO DO WHATSAPP
// ==================================

const meuNumero = "5541995751612";
const numeroMae = "5541988033337";

const mensagem =
    "Surpresa! Já estou pronta para receber meu presente! ❤️ Pode vir!";

// ==================================
// FUNÇÃO PARA ABRIR O WHATSAPP
// ==================================

function avisar(numero) {
    const linkWhatsApp =
        "https://wa.me/" +
        numero +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(linkWhatsApp, "_blank");
}

// ==================================
// BOTÕES DE AVISO
// ==================================

document.getElementById("btnMiguel").addEventListener("click", function () {
    avisar(meuNumero);
});

document.getElementById("btnMae").addEventListener("click", function () {
    avisar(numeroMae);
});

document.getElementById("btnAmbos").addEventListener("click", function () {
    avisar(meuNumero);

    setTimeout(function () {
        avisar(numeroMae);
    }, 1000);
});