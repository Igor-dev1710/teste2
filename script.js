
// =========================================
// LISTA DE CARTAS
// =========================================

// Todas as cartas ficam armazenadas dentro desta lista.
// Para adicionar uma nova carta, basta criar outro objeto aqui.

const cartas = [

    // Primeira carta
    {
        // Casa responsável pela aparência do envelope
        // Opções: "corvinal" ou "lufa-lufa"
        casa: "corvinal",

        // Título que aparecerá no envelope e na carta
        titulo: "Um sentimento especial",

        // Data exibida no envelope
        data: "01 de dezembro de 2026",

        // Conteúdo da carta
        // Use \n para pular uma linha
        texto: `Meu amor,

Esta é a primeira carta do nosso pequeno cantinho.

Quero que cada palavra aqui represente um pouco do que sinto por você.

Com carinho!`
    },

    // Segunda carta
    {
        casa: "lufa-lufa",
        titulo: "Sobre nós",
        data: "02 de dezembro de 2026",
        texto: `Minha querida,

Existem coisas que às vezes são difíceis de explicar, mas que merecem ser escritas.

Você é muito especial para mim.`
    }

];


// =========================================
// INFORMAÇÕES DAS CASAS
// =========================================

// Este objeto guarda o nome e o símbolo de cada casa.
// O JavaScript utiliza essas informações ao criar os envelopes.

const casas = {

    corvinal: {
        nome: "CORVINAL",
        simbolo: "🦅"
    },

    "lufa-lufa": {
        nome: "LUFA-LUFA",
        simbolo: "🦡"
    }

};


// =========================================
// SELEÇÃO DOS ELEMENTOS HTML
// =========================================

// Busca o espaço onde os envelopes serão criados.
const listaCartas = document.getElementById("lista-cartas");

// Busca a janela que exibe o conteúdo da carta.
const modal = document.getElementById("modal-carta");

// Busca o botão que fecha a carta.
const botaoFechar = document.getElementById("fechar-carta");

// Busca os espaços que receberão as informações da carta.
const campoCasa = document.getElementById("carta-casa");
const campoData = document.getElementById("carta-data");
const campoTitulo = document.getElementById("carta-titulo");
const campoTexto = document.getElementById("carta-texto");


// =========================================
// FUNÇÃO PARA MOSTRAR OS ENVELOPES
// =========================================

// Percorre a lista de cartas e cria um envelope para cada uma.

function mostrarCartas() {

    // Limpa o conteúdo anterior da lista.
    listaCartas.innerHTML = "";

    // Percorre todas as cartas.
    // "carta" representa o objeto atual.
    // "indice" representa sua posição na lista.
    cartas.forEach((carta, indice) => {

        // Busca as informações da casa correspondente.
        const casa = casas[carta.casa];

        // Cria um novo elemento HTML do tipo botão.
        const envelope = document.createElement("button");

        // Define o tipo do botão para evitar envio de formulários.
        envelope.type = "button";

        // Adiciona as classes de estilo.
        // Uma classe geral e outra específica da casa.
        envelope.className = `envelope ${carta.casa}`;

        // Insere o conteúdo que aparecerá dentro do envelope.
        envelope.innerHTML = `

            <!-- Símbolo da casa dentro do lacre -->
            <div class="lacre ${carta.casa}">
                ${casa.simbolo}
            </div>

            <!-- Título da carta -->
            <h3>${carta.titulo}</h3>

            <!-- Data da carta -->
            <p class="data">${carta.data}</p>

        `;

        // Quando o envelope for clicado, abre a carta correspondente.
        // O índice informa qual carta deve ser aberta.
        envelope.addEventListener("click", () => {
            abrirCarta(indice);
        });

        // Adiciona o envelope criado dentro da lista de cartas.
        listaCartas.appendChild(envelope);

    });

}


// =========================================
// FUNÇÃO PARA ABRIR UMA CARTA
// =========================================

// Recebe o índice da carta que o usuário clicou.

function abrirCarta(indice) {

    // Busca a carta correspondente na lista.
    const carta = cartas[indice];

    // Busca as informações da casa da carta.
    const casa = casas[carta.casa];

    // Preenche os elementos da janela com as informações da carta.
    campoCasa.textContent = `${casa.nome} ${casa.simbolo}`;
    campoData.textContent = carta.data;
    campoTitulo.textContent = carta.titulo;
    campoTexto.textContent = carta.texto;

    // Adiciona a classe "aberto" ao modal.
    // O CSS utiliza essa classe para exibir a janela.
    modal.classList.add("aberto");

}


// =========================================
// FUNÇÃO PARA FECHAR UMA CARTA
// =========================================

// Remove a classe "aberto", escondendo a janela.

function fecharCarta() {

    modal.classList.remove("aberto");

}


// =========================================
// EVENTOS DE FECHAMENTO
// =========================================

// Fecha a carta quando o botão de fechar é clicado.
botaoFechar.addEventListener("click", fecharCarta);


// Fecha a carta quando o usuário clica no fundo escuro.
// Se clicar no papel da carta, ela continua aberta.
modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {
        fecharCarta();
    }

});


// Fecha a carta quando a tecla ESC é pressionada.
document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        fecharCarta();
    }

});


// =========================================
// INICIALIZAÇÃO DO SITE
// =========================================

// Executa a função assim que o JavaScript é carregado.
// Dessa forma, os envelopes aparecem automaticamente.

mostrarCartas();

