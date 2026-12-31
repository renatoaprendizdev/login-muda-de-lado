
// ELEMENTOS DO CARTÃO

const loginCard = document.getElementById("loginCard");

const abrirLogin = document.getElementById("abrirLogin");

const fecharLogin = document.getElementById("fecharLogin");

const mostrarSenha = document.getElementById("mostrarSenha");

const senha = document.getElementById("senha");

const formLogin = document.getElementById("formLogin");

const mensagem = document.getElementById("mensagem");

const frente = document.querySelector(".card-front");

const verso = document.querySelector(".card-back");


// ESTADO INICIAL

verso.inert = true;


// FUNÇÃO PARA ABRIR O LOGIN

function abrirFormulario() {

    loginCard.classList.add("flipped");

    frente.inert = true;
    verso.inert = false;

}


// FUNÇÃO PARA FECHAR O LOGIN

function fecharFormulario() {

    loginCard.classList.remove("flipped");

    frente.inert = false;
    verso.inert = true;

    mensagem.textContent = "";

    senha.type = "password";

    mostrarSenha.textContent = "Mostrar";

    formLogin.reset();

    abrirLogin.focus();

}


// ABRIR AUTOMATICAMENTE AO ACESSAR

window.addEventListener("load", function () {

    setTimeout(function () {

        abrirFormulario();

    }, 700);

});


// BOTÃO ABRIR

abrirLogin.addEventListener("click", function () {

    abrirFormulario();

});


// BOTÃO FECHAR

fecharLogin.addEventListener("click", function () {

    fecharFormulario();

});


// MOSTRAR E OCULTAR SENHA

mostrarSenha.addEventListener("click", function () {

    if (senha.type === "password") {

        senha.type = "text";

        mostrarSenha.textContent = "Ocultar";

    } else {

        senha.type = "password";

        mostrarSenha.textContent = "Mostrar";

    }

});


// FECHAR COM A TECLA ESC

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        loginCard.classList.contains("flipped")
    ) {

        fecharFormulario();

    }

});


// ENVIO DO FORMULÁRIO

formLogin.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;

    const senhaDigitada = senha.value;

    if (email && senhaDigitada) {

        mensagem.style.color = "#4ade80";

        mensagem.textContent =
            "Formulário preenchido com sucesso!";

    }

});