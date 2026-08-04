console.log("login funcionando")

import {createSenacChat} from "senac-chat";

const chat = createSenacChat({
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

const formulario = document.querySelector("form");
const inputNome = document.getElementById("nome");
const inputCelular = document.getElementById("celular");

formulario.addEventListener("submit", fazerLogin);

async function fazerLogin(event) {
    event.preventDefault();
    const nome = inputNome.value.trim();
    const celular = inputCelular.value.trim();

    if (nome === "" || celular === ""){
        alert("Preencha todos os campos!");
        return;
    }

    const usuario = await chat.register({ //registra o usuario
        phone: celular,
        displayName: nome,
        appName: "TDS-CHAT"
    });

    //localStorage serve para guardar informações no navegador
    localStorage.setItem("senac-phone", usuario.phone); //salva o telefone no localStorage
    localStorage.setItem("senac-name", usuario.displayName); //salva o nome no localStorage

    window.location.href = "../contatos/contatos.html"; //vai para a página de contatos
}