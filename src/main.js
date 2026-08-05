import "./registerServiceWorker.js";
import "./style.css";

console.log("main iniciou");

import { createSenacChat } from "senac-chat";

const chat = createSenacChat({
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

// LOGIN
const formulario = document.getElementById("form-login");
const nome = document.getElementById("nome");
const celular = document.getElementById("celular");

// CONTATOS
const listaContatos = document.getElementById("lista-contatos");
const buscar = document.getElementById("buscar-contato");
const nomeContato = document.getElementById("nome-contato");

// CHAT
const mensagens = document.getElementById("mensagens");
const texto = document.getElementById("texto");
const btnEnviar = document.getElementById("btn-enviar");

const telaLogin = document.getElementById("tela-login");
const telaContatos = document.getElementById("tela-contatos");
const telaChat = document.getElementById("tela-chat");

function mostrarTela(tela){
    telaLogin.classList.add("oculto");
    telaContatos.classList.add("oculto");
    telaChat.classList.add("oculto");

    tela.classList.remove("oculto");
}

if (formulario){
  formulario.addEventListener("submit", fazerLogin);
}

async function fazerLogin(event){
    event.preventDefault();

    if(nome.value == "" || celular.value == ""){
        alert("Preencha todos os campos!");
        return;
    }

    const usuario = await chat.register({
        phone: celular.value,
        displayName: nome.value,
        appName: "TDS-CHAT"
    });

    localStorage.setItem("senac-phone", usuario.phone);
    mostrarTela(telaContatos);
    carregarContatos();
    receberMensagens();
}

// CARREGAR CONTATOS
async function carregarContatos(){
    listaContatos.innerHTML = "";
    const contatos = await chat.listContacts();
    console.log(contatos);
    contatos.forEach(contato => {

        const div = document.createElement("div");
        div.classList.add("contato");
        div.innerHTML =  `
         <div class="foto-contato"></div>

        <div class="info-contato">
         <h3 class="nome-contato">${contato.display_name || ""}</h3>
         <p class="telefone-contato">${contato.phone}</p>
        </div>
    `;

        div.addEventListener("click", function(){
            abrirChat(contato);
        });

        listaContatos.appendChild(div);
    });
}

buscar.addEventListener("input", pesquisarContatos);
function pesquisarContatos(){

    const texto = buscar.value.toLowerCase();
    const contatos = document.querySelectorAll(".contato");

    contatos.forEach(contato => {
        const nome = contato.innerText.toLowerCase();

        if(nome.includes(texto)){
            contato.style.display = "block";
        }else{
            contato.style.display = "none";
        }
    });
}

// ABRIR CHAT

let contatoAtual = null;

async function abrirChat(contato){

    contatoAtual = contato;

     nomeContato.innerText = contato.display_name || contato.phone;

    mostrarTela(telaChat);

    mensagens.innerHTML = "";

    const historico = await chat.getHistory({
        with: contato.phone
    });

    historico.forEach(msg => {

        const div = document.createElement("div");

        if(msg.from_phone == contato.phone){
            div.classList.add("recebida");
        }else{
            div.classList.add("enviada");
        }

        div.innerText = msg.text;

        mensagens.appendChild(div);
    });

}
// ENVIAR MENSAGEM

if (btnEnviar){
  btnEnviar.addEventListener("click", enviarMensagem);
}

async function enviarMensagem(){

    if(!contatoAtual){
        alert("Escolha um contato primeiro");
        return;
    }
    const mensagem = texto.value;

    if(mensagem == ""){
        return;
    }

    await chat.sendMessage({
        to: contatoAtual.phone,
        text: mensagem
    });

    const div = document.createElement("div");

    div.classList.add("enviada");
    div.innerText = mensagem;

    mensagens.appendChild(div);

    texto.value = "";
}

// RECEBER MENSAGENS

async function receberMensagens(){
    chat.onMessage((msg) => {

        if(!contatoAtual){
            return;
        }

        if(msg.from_phone != contatoAtual.phone){
            return;
        }

        const div = document.createElement("div");

        div.classList.add("recebida");
        div.innerText = msg.text;

        mensagens.appendChild(div);

    });
}

