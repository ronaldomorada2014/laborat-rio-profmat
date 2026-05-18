let vazaoEfetiva = 0;

function iniciarLaboratorio(tipo) {
    const inputA = document.getElementById('valor-a');
    const inputB = document.getElementById('valor-b');
    
    let a = Math.abs(parseInt(inputA.value)) || 0;
    const b = parseInt(inputB.value) || 0;
    const corpo = document.getElementById('corpo-tabela');
    
    vazaoEfetiva = (tipo === 'esvaziar') ? -a : a;

    document.getElementById('area-trabalho').style.display = 'block';
    corpo.innerHTML = '';

    for (let x = 0; x <= 10; x++) {
        let calculoY = vazaoEfetiva * x + b;
        let y = Math.max(0, calculoY); 
        let displayY = (x <= 3) ? y : "?";
        corpo.innerHTML += `<tr><td>${x}</td><td><strong>${displayY}</strong></td></tr>`;
    }
    
    // Reseta o estado das perguntas para uma nova simulação
    document.getElementById('p1').style.display = 'block';
    document.getElementById('p2').style.display = 'none';
    document.getElementById('p3').style.display = 'none';
    document.getElementById('p4').style.display = 'none';
    
    // Limpa feedbacks antigos
    document.querySelectorAll('.feedback').forEach(f => {
        f.style.display = 'none';
        f.innerHTML = '';
    });
}

function validarP1() {
    const resp = document.getElementById('resp1').value;
    const f = document.getElementById('f1');
    
    if(resp === "") return;

    const correto = (vazaoEfetiva > 0 && resp === "crescente") || (vazaoEfetiva < 0 && resp === "decrescente");
    
    f.style.display = 'block';
    if(correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Isso mesmo! O sinal da vazão determina se o volume aumenta ou diminui.";
        document.getElementById('p2').style.display = 'block'; // Ativa a próxima pergunta
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Observe a tendência dos números na tabela. Eles estão subindo ou descendo?";
    }
}

function validarP2() {
    const b = parseInt(document.getElementById('valor-b').value);
    const resp = parseInt(document.getElementById('resp2').value);
    const f = document.getElementById('f2');
    
    let valor5 = Math.max(0, vazaoEfetiva * 5 + b);
    
    f.style.display = 'block';
    if(resp === valor5) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Excelente! f(5) = " + valor5;
        document.getElementById('p3').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Tente novamente. Lembre-se: Inicial + (Tempo * Vazão).";
    }
}

function validarP3() {
    const b = parseInt(document.getElementById('valor-b').value);
    const resp = parseInt(document.getElementById('resp3').value);
    const f = document.getElementById('f3');
    
    let valor10 = Math.max(0, vazaoEfetiva * 10 + b);
    
    f.style.display = 'block';
    if(resp === valor10) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Perfeito! Valor final: " + valor10;
        document.getElementById('p4').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Verifique o cálculo para x = 10.";
    }
}

function mostrarConclusao() {
    const b = parseInt(document.getElementById('valor-b').value);
    const f = document.getElementById('f4');
    f.style.display = 'block';
    f.className = "feedback correto";
    f.innerHTML = `<strong>Rastro Identificado:</strong> f(x) = ${vazaoEfetiva}x + ${b}`;
}