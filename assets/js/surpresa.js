// ==================================
// CONFIGURAÇÃO DO WHATSAPP
// ==================================

const meuNumero = "5541995751612";

const mensagem =
    "Surpresa! Já estou pronta para receber meu presente! ❤️ Pode vir!";

// ==================================
// BOTÃO DE AVISO
// ==================================

const btnAvisar = document.getElementById("btnAvisar");

btnAvisar.addEventListener("click", function () {

    const linkWhatsApp =
        "https://wa.me/" +
        meuNumero +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(linkWhatsApp, "_blank");

});