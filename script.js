// Acessibilidade: Escala de fonte e Contraste
let currentScale = 1;

function toggleFontSize() {
  currentScale = currentScale === 1 ? 1.2 : 1;
  document.documentElement.style.setProperty('--font-scale', currentScale);
}

function toggleDarkMode() {
  document.body.classList.toggle('high-contrast');
}

// Botão Voltar ao Topo
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Portal de Escuta - Resposta Automática
function enviarDesabafo(event) {
  event.preventDefault();
  const respostaDiv = document.getElementById('respostaEscuta');
  const mensagensMotivacionais = [
    "Sua voz importa. O primeiro passo para resolver um problema é não guardá-lo para si.",
    "Lembre-se: Você não está sozinho. Existem pessoas na escola e em casa prontas para apoiar você.",
    "Coragem não é a ausência de medo, mas a decisão de que algo é mais importante que o medo."
  ];
  
  const fraseAleatoria = mensagensMotivacionais[Math.floor(Math.random() * mensagensMotivacionais.length)];
  
  respostaDiv.innerHTML = `
    <p><strong><i class="fa-solid fa-circle-check"></i> Mensagem Recebida pelo Protocolo S.I.M.U.L.A.D.O.</strong></p>
    <p>"${fraseAleatoria}"</p>
    <small>*Aviso: Nenhuma informação digitada foi armazenada no sistema.</small>
  `;
  respostaDiv.classList.remove('hidden');
  document.getElementById('escutaForm').reset();
}

// 3. Quiz Interativo (5 Perguntas)
const perguntasQuiz = [
  {
    q: "1. Divulgar fotos embaraçosas ou segredos de alguém em redes sociais sem autorização é:",
    opts: ["Uma brincadeira normal de internet", "Cyberbullying e violação de privacidade", "Estratégia para ganhar seguidores"],
    ans: 1
  },
  {
    q: "2. Qual destas opções é a senha mais segura contra invasões?",
    opts: ["12345678", "nome123", "St4rk#2026!Sec"],
    ans: 2
  },
  {
    q: "3. Se você presenciar um colega sendo atacado virtualmente em um grupo, o ideal é:",
    opts: ["Incentivar os ataques", "Não apoiar a agressão e reportar aos moderadores/escola", "Compartilhar com outros grupos"],
    ans: 1
  },
  {
    q: "4. A atitude de respeitar opiniões e características diferentes no ambiente escolar demonstra:",
    opts: ["Fraqueza de posicionamento", "Empatia e maturidade cidadã", "Perda de tempo"],
    ans: 1
  },
  {
    q: "5. O que fazer se um desconhecido pedir informações pessoais ou fotos suas em jogos ou redes?",
    opts: ["Enviar imediatamente", "Bloquear, não enviar nada e avisar um adulto de confiança", "Marcar um encontro presencial"],
    ans: 1
  }
];

function carregarQuiz() {
  const container = document.getElementById('quizContainer');
  container.innerHTML = '';
  
  perguntasQuiz.forEach((p, idx) => {
    const qDiv = document.createElement('div');
    qDiv.style.marginBottom = '15px';
    qDiv.innerHTML = `<p><strong>${p.q}</strong></p>` + 
      p.opts.map((opt, i) => `
        <label style="display:block; margin: 4px 0;">
          <input type="radio" name="q${idx}" value="${i}"> ${opt}
        </label>
      `).join('');
    container.appendChild(qDiv);
  });
}

function verificarQuiz() {
  let acertos = 0;
  perguntasQuiz.forEach((p, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if (selected && parseInt(selected.value) === p.ans) {
      acertos++;
    }
  });

  const resDiv = document.getElementById('resultadoQuiz');
  resDiv.innerHTML = `<p><strong>Resultado do Diagnóstico:</strong> Você acertou ${acertos} de ${perguntasQuiz.length} perguntas.</p>`;
  resDiv.classList.remove('hidden');
}

// Inicialização
document.addEventListener('DOMContentLoaded', carregarQuiz);