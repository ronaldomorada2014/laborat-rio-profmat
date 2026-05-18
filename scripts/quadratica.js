let cenarioAtual = '';
let coef = { a: 0, b: 0, c: 0 };

function iniciarLaboratorio(tipo) {
    cenarioAtual = tipo;
    const corpo = document.getElementById('corpo-tabela');
    const contexto = document.getElementById('contexto-texto');
    
    if (tipo === 'expansao') {
        // f(x) = 1x² + 2x + 5
        coef = { a: 1, b: 2, c: 5 };
        contexto.innerHTML = "Cenário: Construção de um piso quadrado com bordas fixas. A área cresce sem parar.";
        document.getElementById('texto-p3').innerHTML = "<strong>3. Tendência:</strong> Qual será a área se o lado chegar a <strong>x = 6</strong>?";
    } else {
        // f(x) = -1x² + 10x + 8
        coef = { a: -1, b: 10, c: 8 };
        contexto.innerHTML = "Cenário: Cercar um jardim com tela fixa. Existe um ponto onde a área é máxima.";
        document.getElementById('texto-p3').innerHTML = "<strong>3. Ponto Crítico:</strong> Para qual valor de <b>x</b> a área atinge seu <b>valor máximo</b> de 33?";
    }

    document.getElementById('area-trabalho').style.display = 'block';
    corpo.innerHTML = '';

    // Gera tabela com lacunas (x de 0 a 6)
    for (let x = 0; x <= 6; x++) {
        let y = coef.a * (x * x) + (coef.b * x) + coef.c;
        let displayY = (x <= 3) ? y : "?"; 
        corpo.innerHTML += `<tr><td>${x}</td><td><strong>${displayY}</strong></td></tr>`;
    }

    resetarPerguntas();
}

function validarP1(escolhaSim) {
    const f = document.getElementById('f1');
    f.style.display = 'block';
    if (!escolhaSim) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Correto! Na função quadrática, o rastro da variação não é constante.";
        document.getElementById('p2').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Observe a diferença entre os resultados. 5 para 8 (+3), 8 para 13 (+5)... não é constante!";
    }
}

function validarP2() {
    const resp = parseInt(document.getElementById('resp2').value);
    const f = document.getElementById('f2');
    let corretoY = coef.a * (4 * 4) + (coef.b * 4) + coef.c;

    f.style.display = 'block';
    if (resp === corretoY) {
        f.className = "feedback correto";
        f.innerHTML = `✅ Perfeito! f(4) = ${corretoY}.`;
        document.getElementById('p3').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = `❌ Faça o cálculo: (${coef.a} * 4²) + (${coef.b} * 4) + ${coef.c}`;
    }
}

function validarP3() {
    const resp = parseInt(document.getElementById('resp3').value);
    const f = document.getElementById('f3');
    let alvo = (cenarioAtual === 'expansao') ? (coef.a * 36 + coef.b * 6 + coef.c) : 5;

    f.style.display = 'block';
    if (resp === alvo) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Exatamente! Você identificou o comportamento da curva.";
        prepararConclusao();
    } else {
        f.className = "feedback errado";
        f.innerHTML = (cenarioAtual === 'expansao') ? "❌ Tente calcular f(6)." : "❌ Dica: Olhe o rastro... onde a área começou a diminuir?";
    }
}

function prepararConclusao() {
    document.getElementById('p4').style.display = 'block';
    const opcoes = document.getElementById('opcoes-lei');
    const leiCorreta = `f(x) = ${coef.a}x² + ${coef.b}x + ${coef.c}`;
    
    opcoes.innerHTML = `
        <button onclick="finalizar(true)" class="btn-acao" style="background: #bdc3c7; color: #2c3e50;">${leiCorreta}</button>
        <button onclick="finalizar(false)" class="btn-acao" style="background: #bdc3c7; color: #2c3e50;">f(x) = ${coef.b}x + ${coef.c}</button>
    `;
}

function finalizar(acertou) {
    const f = document.getElementById('f4');
    f.style.display = 'block';
    if(acertou) {
        f.className = "feedback correto";
        f.innerHTML = "🎉 Parabéns! Você dominou o rastro da função quadrática completa.";
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Quase! Mas lembre-se que o termo x² é o que faz a área crescer de forma curva.";
    }
}

function resetarPerguntas() {
    document.getElementById('p1').style.display = 'block';
    document.getElementById('p2').style.display = 'none';
    document.getElementById('p3').style.display = 'none';
    document.getElementById('p4').style.display = 'none';
    document.querySelectorAll('.feedback').forEach(f => f.style.display = 'none');
}