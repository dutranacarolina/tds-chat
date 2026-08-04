import {createSenacChat} from "senac-chat";

const chat = createSenacChat({
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

const listaContatos = document.getElementById("lista-contatos");
const pesquisar = document.getElementById("buscar-contato");


pesquisar.addEventListener("input", pesquisarContatos);

async function carregarContatos(){
    const telefone = localStorage.getItem("senac-phone");//pega o telefone do localStorage
    await chat.identify(telefone); //identifica o usuário com o telefone salvo no localStorage
    const contatos = await chat.listContatos(); //pega a lista de contatos do usuário
    
    listaContatos.innerHTML = ""; //limpa a lista de contatos
    for ( let i=0; i < contatos.length; i++ ){
        const contato = document.createElement("div");
        contato.className = "contato";

        contato.innerHTML = `
            <div class = "foto-contato"></div>

            <h3 class = "nome-contato">
                ${contatos[i].displayName}
            </h3>
        `;
        
        contato.addEventListener("click", () => { //adiciona um evento de clique no contato
            abrirChat(contatos[i]); //abre o chat com o telefone do contato
        });

        listaContatos.appendChild(contato);
  }   
}
carregarContatos();

// Abre a conversa da pessoa clicada
function abrirChat(contato){
    localStorage.setItem("contato", contato.phone); //salva o telefone do contato no localStorage
    window.location.href = "/chat.html"; //vai para a página de chat
}   

// Pesquisa os contatos
function pesquisarContatos(){
    const texto = pesquisa.value.toLowerCase();
    console.log(texto);
}

