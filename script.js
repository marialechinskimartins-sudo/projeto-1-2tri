// ACESSIBILIDADE: ALTERAÇÃO DO TAMANHO DA FONTE
let currentScale = 1;

function toggleFontSize() {
  currentScale = currentScale === 1 ? 1.18 : 1;
  document.documentElement.style.setProperty('--font-scale', currentScale);
}

// ACESSIBILIDADE: MODO ALTO CONTRASTE (GAMA CONTRAST)
function toggleContrast() {
  document.body.classList.toggle('high-contrast');
}

// BOTÃO VOLTAR AO TOPO
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. PORTAL DE ESCUTA - PROCESSAMENTO E RESPOSTA AUTOMÁTICA
function processarDesabafo(event) {
  event.preventDefault();
  
  const respostaBox = document.getElementById('respostaEscuta');
  const mensagensInspiradoras = [
    "Sua coragem de expressar o que sente é o primeiro passo para transformar sua realidade. Lembre-se: controlar a tempestade interna é a maior das forças.",
    "Nenhum ataque virtual ou provocação física define quem você é. Existe uma rede inteira de apoio pronta para ficar ao seu lado.",
    "A verdadeira força está na empatia e na busca de ajuda. Você não precisa carregar esse peso sozinho!"
  ];

  const fraseEscolhida = mensagensInspiradoras[Math.floor(Math.random() * mensagensInspiradoras.length)];

  respostaBox.innerHTML = `
    <p><strong><i class="fa-solid fa-circle-check"></i> Mensagem Acolhida com Sucesso!</strong></p>
    <p class="motivational-quote">"${fraseEscolhida}"</p>
    <hr style="margin: 10px 0; border-color: var(--hulk-green);">
    <small><i class="fa-solid fa-lock"></i> Nota de Segurança: Este formulário é uma simulação. Nenhuma informação pessoal foi gravada ou transmitida.</small>
  `;
  
  respostaBox.classList.remove('hidden');
  document.getElementById('escutaForm').reset();
}

// 3. QUIZ INTERATIVO - 8 PERGUNTAS SOBRE BULLYING E CYBERBULLYING
const perguntasBullying = [
  {
    q: "1. O que caracteriza o bullying no ambiente escolar?",
    opts: [
      "Uma discussão esporádica entre dois colegas de classe.",
      "Agressões físicas, verbais ou psicológicas repetidas e intencionais contra alguém.",
      "Apenas brincadeiras normais de mau gosto entre amigos."
    ],
    ans: 1
  },
  {
    q: "2. Se alguém cria um perfil falso para insultar ou espalhar boatos de um colega na internet, isso é:",
    opts: [
      "Cyberbullying e crime cibernético.",
      "Apenas uma zoação inofensiva de redes sociais.",
      "Livre manifestação de opinião sem consequências."
    ],
    ans: 0
  },
  {
    q: "3. Qual é a melhor atitude ao presenciar um colega sendo ridicularizado no pátio da escola?",
    opts: [
      "Gravar com o celular e compartilhar nos grupos de mensagem.",
      "Apoiar a vítima, não se juntar aos agressores e avisar um professor ou pedagogo.",
      "Ficar em silêncio e rir junto para não se tornar o próximo alvo."
    ],
    ans: 1
  },
  {
    q: "4. Caso você seja vítima de ataques virtuais constantes (Cyberbullying), o que deve fazer?",
    opts: [
      "Responder com ofensas ainda mais graves.",
      "Apagar a conta e guardar o segredo para si.",
      "Salvar as provas (prints) e buscar ajuda imediata com um adulto de confiança."
    ],
    ans: 2
  },
  {
    q: "5. Isolar propositalmente um colega de todas as atividades e grupos com a intenção de fazê-lo sofrer é uma forma de:",
    opts: [
      "Bullying relacional/social.",
      "Exercício de liderança.",
      "Organização natural de grupos."
    ],
    ans: 0
  },
  {
    q: "6. Por que 'brincadeiras' que fazem a outra pessoa chorar ou sentir vergonha NÃO são brincadeiras?",
    opts: [
      "Porque se causam sofrimento e não têm consentimento, trata-se de agressão.",
      "Porque a pessoa que chora é 'fresca'.",
      "São brincadeiras sim, desde que os outros estejam se divertindo."
    ],
    ans: 0
  },
  {
    q: "7. O que você pode fazer para ajudar a construir uma escola mais segura e livre de bullying?",
    opts: [
      "Praticar a empatia, acolher quem está isolado e denunciar abusos.",
      "Ignorar quem é diferente de você.",
      "Incentivar apelidos pejorativos."
    ],
    ans: 0
  },
  {
    q: "8. Qual canal oficial gratuito e sigiloso pode ser acionado no Brasil em casos de violação de direitos humanos e bullying grave?",
    opts: [
      "Disque 100 e plataforma SaferNet Brasil.",
      "Redes sociais do grêmio estudantil apenas.",
      "Nenhum, não existem canais oficiais de denúncia."
    ],
    ans: 0
  }
];

// INJETAR PERGUNTAS NO DOM
function carregarQuiz() {
  const container = document.getElementById('quizContainer');
  container.innerHTML = '';

  perguntasBullying.forEach((item, index) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-item';
    
    let optionsHTML = item.opts.map((opcao, i) => `
      <label>
        <input type="radio" name="pergunta_${index}" value="${i}"> ${opcao}
      </label>
    `).join('');

    qDiv.innerHTML = `
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">${optionsHTML}</div>
    `;

    container.appendChild(qDiv);
  });
}

// AVALIAR RESPOSTAS DO QUIZ
function avaliarQuiz() {
  let pontos = 0;
  let respondidas = 0;

  perguntasBullying.forEach((item, index) => {
    const selecionado = document.querySelector(`input[name="pergunta_${index}"]:checked`);
    if (selecionado) {
      respondidas++;
      if (parseInt(selecionado.value) === item.ans) {
        pontos++;
      }
    }
  });

  const resultadoDiv = document.getElementById('resultadoQuiz');
  
  if (respondidas < perguntasBullying.length) {
    resultadoDiv.innerHTML = `<p style="color: #e74c3c;"><strong><i class="fa-solid fa-triangle-exclamation"></i> Atenção:</strong> Você respondeu ${respondidas} de 8 perguntas. Responda todas para ver seu diagnóstico completo!</p>`;
  } else {
    let mensagemAvaliacao = pontos >= 6 
      ? "Excelente! Sua consciência sobre empatia e segurança digital está afiada como a força de um herói." 
      : "Bom esforço! Revise os pontos do portal para fortalecer ainda mais seu conhecimento sobre como combater o bullying.";

    resultadoDiv.innerHTML = `
      <h3><i class="fa-solid fa-trophy"></i> Resultado do Protocolo Gama:</h3>
      <p>Você acertou <strong>${pontos} de 8</strong> perguntas.</p>
      <p>${mensagemAvaliacao}</p>
    `;
  }

  resultadoDiv.classList.remove('hidden');
}

// INICIALIZAR QUIZ AO CARREGAR A PÁGINA
document.addEventListener('DOMContentLoaded', carregarQuiz);