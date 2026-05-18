let cenarioAtual = '';

// Funções controladas com coeficientes fixos e naturais
// Proliferação: f(x) = 3 * 2^x + 5
// Filtração: f(x) = 64 * (0.5)^x + 2
function calcularY(x) {
    if (cenarioAtual === 'proliferação') {
        return 3 * Math.pow(2, x) + 5;
    } else {
        return 64 * Math.pow(0.5, x) + 2;
    }
}

function iniciarLaboratorio(tipo) {
    cenarioAtual = tipo;
    const corpo = document.getElementById('corpo-tabela');
    const contexto = document.getElementById('contexto-texto');
    
    if (tipo === 'proliferação') {
        contexto.innerHTML = "Cenário: Observação de elementos biológicos que duplicam sua base a cada etapa, partindo de uma população inicial acrescida de uma constante laboratorial.";
        document.getElementById('texto-p4').innerHTML = "<strong>4. Velocidade do Crescimento:</strong> Devido ao impacto exponencial, calcule o valor exato gerado na etapa final da tabela para <strong>x = 6</strong>:";
    } else {
        contexto.innerHTML = "Cenário: Sistema de filtragem onde a concentração de impurezas cai pela metade a cada estágio de retenção instalado.";
        document.getElementById('texto-p4').innerHTML = "<strong>4. Comportamento do Limite:</strong> À medida que a filtragem avança, qual o valor medido para <strong>x = 6</strong>? (Note como a redução diminui de ritmo).";
    }

    document.getElementById('area-trabalho').style.display = 'block';
    corpo.innerHTML = '';

    // Preenche de x = 0 até 6, ocultando do 4 em diante
    for (let x = 0; x <= 6; x++) {
        let y = calcularY(x);
        let displayY = (x <= 3) ? y : "?";
        corpo.innerHTML += `<tr><td>${x}</td><td><strong>${displayY}</strong></td></tr>`;
    }

    resetarPerguntas();
}

function validarP1(escolhaNaoConstante) {
    const f = document.getElementById('f1');
    f.style.display = 'block';
    if (escolhaNaoConstante) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Excelente. Você percebeu que a taxa de variação linear não se aplica aqui. O rastro muda mais rápido.";
        document.getElementById('p2').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Incorreto. Subtraia os valores: as diferenças encontradas estão aumentando ou diminuindo, logo não são estáveis.";
    }
}

function validarP2() {
    const resp = document.getElementById('resp2').value;
    const f = document.getElementById('f2');
    f.style.display = 'block';

    if (resp === 'multiplicacao') {
        f.className = "feedback correto";
        f.innerHTML = "✅ Correto! O rastro avança por uma razão multiplicativa (ou divisão, que é a multiplicação pelo inverso).";
        document.getElementById('p3').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Não. Somas gerariam uma linha reta. Veja que o valor muda multiplicando os termos anteriores.";
    }
}

function validarP3() {
    const resp = parseInt(document.getElementById('resp3').value);
    const f = document.getElementById('f3');
    let gabarito = calcularY(4);

    f.style.display = 'block';
    if (resp === gabarito) {
        f.className = "feedback correto";
        f.innerHTML = `✅ Perfeito! O valor correspondente para x = 4 é ${gabarito}.`;
        document.getElementById('p4').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = `❌ Incorreto. Continue aplicando o padrão observado para encontrar o valor correspondente a x = 4.`;
    }
}

function validarP4() {
    const resp = parseInt(document.getElementById('resp4').value);
    const f = document.getElementById('f4');
    let gabarito = calcularY(6);

    f.style.display = 'block';
    if (resp === gabarito) {
        f.className = "feedback correto";
        f.innerHTML = `✅ Exato! Na etapa 6, chegamos com precisão ao valor ${gabarito}.`;
        document.getElementById('p5').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = `❌ Verifique suas contas para o ponto x = 6.`;
    }
}

function validarP5() {
    const resp = parseInt(document.getElementById('resp5').value);
    const f = document.getElementById('f5');
    let termoC = (cenarioAtual === 'proliferação') ? 5 : 2;

    f.style.display = 'block';
    if (resp === termoC) {
        f.className = "feedback correto";
        f.innerHTML = `✅ Ótima percepção! Esse valor representa a constante de deslocamento vertical (assíntota da curva).`;
        prepararConclusao();
    } else {
        f.className = "feedback errado";
        f.innerHTML = `❌ Dica: Subtraia o efeito das potências de 2 dos dados e veja o valor fixo que sempre resta.`;
    }
}

function prepararConclusao() {
    document.getElementById('p6').style.display = 'block';
    const opcoes = document.getElementById('opcoes-lei');
    
    if (cenarioAtual === 'proliferação') {
        opcoes.innerHTML = `
            <button onclick="finalizar(true)" class="btn-acao" style="background: #7f8c8d;">f(x) = 3 · 2^x + 5</button>
            <button onclick="finalizar(false)" class="btn-acao" style="background: #7f8c8d;">f(x) = 2 · 3^x + 5</button>
        `;
    } else {
        opcoes.innerHTML = `
            <button onclick="finalizar(true)" class="btn-acao" style="background: #7f8c8d;">f(x) = 64 · (0.5)^x + 2</button>
            <button onclick="finalizar(false)" class="btn-acao" style="background: #7f8c8d;">f(x) = 2 · (64)^x + 0.5</button>
        `;
    }
}

function finalizar(acertou) {
    const f = document.getElementById('f6');
    f.style.display = 'block';
    if (acertou) {
        f.className = "feedback correto";
        f.innerHTML = "🎉 Conclusão perfeita! Você desvendou com sucesso a mecânica do rastro e a lei da função exponencial completa.";
    } else {
        f.className = "feedbackLayout errado";
        f.innerHTML = "❌ Atenção à posição da base e do valor multiplicador inicial. Tente analisar a outra alternativa.";
    }
}

function resetarPerguntas() {
    document.getElementById('p1').style.display = 'block';
    for (let i = 2; i <= 6; i++) {
        document.getElementById(`p${i}`).style.display = 'none';
    }
    document.querySelectorAll('.feedback').forEach(f => f.style.display = 'none');
}