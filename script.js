// Data do Quiz (5 Perguntas)
const perguntasQuiz = [
    {
        pergunta: "1. Repassar imagens ou vídeos constrangedores de colegas sem permissão é considerado:",
        opcoes: ["A) Uma brincadeira normal", "B) Cyberbullying e uma atitude prejudicial", "C) Uma forma de se comunicar"],
        correta: 1
    },
    {
        pergunta: "2. Qual é a senha considerada mais segura?",
        opcoes: ["A) 12345678", "B) nomeDoPet2024", "C) K#9m!pX2$vL8"],
        correta: 2
    },
    {
        pergunta: "3. O que fazer ao presenciar um colega sofrendo ataques na rede social?",
        opcoes: ["A) Não compartilhar e apoiar/orientar a vítima a denunciar", "B) Curtir o post para ganhar seguidores", "C) Ignorar e repassar para os amigos"],
        correta: 0
    },
    {
        pergunta: "4. A quem recorrer na escola se você estiver enfrentando bullying ou cyberbullying?",
        opcoes: ["A) Ninguém, é melhor guardar para si", "B) Professores, pedagogos ou direção da escola", "C) Apenas comentar em chats anônimos"],
        correta: 1
    },
    {
        pergunta: "5. O que significa agir com empatia no ambiente digital?",
        opcoes: ["A) Tratar as pessoas na rede como gostaria de ser tratado", "B) Postar fotos de outras pessoas sem aviso", "C) Responder com ofensas a quem discorda de você"],
        correta: 0
    }
];

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Acessibilidade: Alternar Tema & Aumentar Fonte ---
    const btnTema = document.getElementById("btn-tema");
    const btnFonte = document.getElementById("btn-fonte");
    let fonteGrande = false;

    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    btnFonte.addEventListener("click", () => {
        fonteGrande = !fonteGrande;
        document.documentElement.style.fontSize = fonteGrande ? "18px" : "16px";
    });

    // --- 2. Portal de Escuta (Simulação sem armazenamento) ---
    const formEscuta = document.getElementById("form-escuta");
    const mensagemResposta = document.getElementById("mensagem-resposta");

    formEscuta.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Limpa o formulário sem salvar nada
        document.getElementById("desabafo").value = "";

        // Exibe mensagem de acolhimento
        mensagemResposta.style.display = "block";
        mensagemResposta.innerHTML = `
            <strong>💙 Obrigado por compartilhar!</strong><br>
            Suas palavras foram ouvidas com carinho. Lembre-se: você é forte, relevante e não precisa carregar seus desafios sozinho. Procurar um professor ou pedagogo de sua confiança pode ser o primeiro passo para encontrar ajuda!
        `;
    });

    // --- 3. Renderização e Lógica do Quiz ---
    const quizContainer = document.getElementById("quiz-container");
    const quizResultado = document.getElementById("quiz-resultado");
    let acertos = 0;
    let perguntaAtual = 0;

    function carregarPergunta() {
        if (perguntaAtual < perguntasQuiz.length) {
            const q = perguntasQuiz[perguntaAtual];
            quizContainer.innerHTML = `
                <div class="pergunta-card">
                    <h3>${q.pergunta}</h3>
                    ${q.opcoes.map((opcao, index) => `
                        <button class="opcao-btn" onclick="responder(${index})">${opcao}</button>
                    `).join('')}
                </div>
            `;
        } else {
            exibirResultado();
        }
    }

    window.responder = function(indiceSelecionado) {
        if (indiceSelecionado === perguntasQuiz[perguntaAtual].correta) {
            acertos++;
        }
        perguntaAtual++;
        carregarPergunta();
    };

    function exibirResultado() {
        quizContainer.style.display = "none";
        quizResultado.style.display = "block";
        quizResultado.innerHTML = `
            <p>🎉 Quiz Concluído!</p>
            <p>Você acertou <strong>${acertos}</strong> de <strong>${perguntasQuiz.length}</strong> perguntas.</p>
            <button onclick="reiniciarQuiz()" class="btn-principal" style="margin-top:1rem;">Tentar Novamente</button>
        `;
    }

    window.reiniciarQuiz = function() {
        acertos = 0;
        perguntaAtual = 0;
        quizResultado.style.display = "none";
        quizContainer.style.display = "block";
        carregarPergunta();
    };

    carregarPergunta();

    // --- 4. Botão Voltar ao Topo ---
    const btnTopo = document.getElementById("btn-topo");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            btnTopo.style.display = "block";
        } else {
            btnTopo.style.display = "none";
        }
    });

    btnTopo.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});