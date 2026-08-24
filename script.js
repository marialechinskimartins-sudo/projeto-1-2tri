// Simulação do Portal de Escuta
document.getElementById('form-escuta').addEventListener('submit', function(e) {
    e.preventDefault();
    const caixaResposta = document.getElementById('resposta-escuta');
    
    caixaResposta.classList.remove('escondido');
    caixaResposta.innerHTML = `
        💙 <strong>Sua mensagem foi ouvida no Palácio Cor-de-Rosa.</strong><br>
        Obrigado por confiar neste espaço. Lembre-se: seus sentimentos são válidos e você é mais forte do que imagina.<br>
        <em>Esta foi uma simulação e seu texto não foi armazenado em lugar nenhum. Se precisar conversar de verdade, busque um adulto de sua confiança ou ligue para o CVV (188).</em>
    `;
    
    this.reset();
});

// Lógica do Quiz Interativo (7 Perguntas)
function calcularQuiz() {
    const respostasCorretas = {
        q1: 'B',
        q2: 'B',
        q3: 'B',
        q4: 'B',
        q5: 'A',
        q6: 'C',
        q7: 'A'
    };

    let pontos = 0;
    const form = document.getElementById('form-quiz');

    for (let q in respostasCorretas) {
        const opcaoSelecionada = form.querySelector(`input[name="${q}"]:checked`);
        if (opcaoSelecionada && opcaoSelecionada.value === respostasCorretas[q]) {
            pontos++;
        }
    }

    const resultadoDiv = document.getElementById('resultado-quiz');
    resultadoDiv.classList.remove('escondido');

    let mensagemFinal = "";
    if (pontos === 7) {
        mensagemFinal = "🌟 Excelente! Você enxerga o mundo com clareza, protege seus amigos e sabe se guardar de armadilhas!";
    } else if (pontos >= 4) {
        mensagemFinal = "👍 Muito bem! Você tem uma boa noção de empatia e segurança digital. Revise as questões que errou!";
    } else {
        mensagemFinal = "💡 O caminho pode parecer confuso. Que tal ler as dicas de orientação na seção de escuta e tentar novamente?";
    }

    resultadoDiv.innerHTML = `<strong>Resultado:</strong> Você acertou ${pontos} de 7 perguntas.<br>${mensagemFinal}`;
}

// Botão de Aumentar Fonte
document.getElementById('btn-fonte').addEventListener('click', function() {
    document.body.classList.toggle('fonte-grande');
});

// Botão de Alto Contraste
document.getElementById('btn-constraste').addEventListener('click', function() {
    document.body.classList.toggle('alto-contraste');
});

// Botão Voltar ao Topo
function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}