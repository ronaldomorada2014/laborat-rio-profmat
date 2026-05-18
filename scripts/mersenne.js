// Variáveis Globais de Controle de Estado Científico
let nEscolhido = 0;
let xEscolhido = 0;
let yEscolhido = 0;

function gerarLaboratorio() {
    // Captura os parâmetros inseridos pelo usuário
    nEscolhido = parseInt(document.getElementById('param-n').value);
    xEscolhido = parseInt(document.getElementById('param-x').value);
    yEscolhido = parseInt(document.getElementById('param-y').value);

    // Validação de segurança para impedir estouro de memória no JS
    if (nEscolhido < 2 || nEscolhido > 8 || xEscolhido < 1 || xEscolhido > 3 || yEscolhido < 1 || yEscolhido > 5) {
        alert("Por favor, respeite os limites operacionais estabelecidos para manter a estabilidade do sistema.");
        return;
    }

    const corpoTabela = document.getElementById('tabela-corpo-m5');
    corpoTabela.innerHTML = ''; // Limpa os registros do visor

    // CONSTRUÇÃO PROGRESSIVA DA TABELA INVESTIGATIVA
    for (let i = 2; i <= 8; i++) {
        let mn = Math.pow(2, i) - 1;
        
        if (i === nEscolhido) {
            // Linha Alvo da Investigação do Estudante: Ocultada com formatação em linha única impedindo quebra
            corpoTabela.innerHTML += `
                <tr id="m5-linha-${i}" style="background-color: #fcf8e3;">
                    <td><b>${i} (Alvo)</b></td>
                    <td><span id="txt-mn-oculto">?</span></td>
                    <td>(M<sub>n</sub>)<sup>${xEscolhido}</sup> + 8<sup>${yEscolhido}</sup></td>
                    <td><span id="txt-res-oculto">?</span></td>
                    <td><span id="txt-z-oculto" style="color: #e74c3c; font-weight: bold;">Bloqueado</span></td>
                </tr>
            `;
        } else {
            // Linhas de Amostragem de Contexto estáveis
            let expressaoValor = Math.pow(mn, xEscolhido) + Math.pow(8, yEscolhido);
            let raiz = Math.sqrt(expressaoValor);
            let ehQuadrado = (raiz % 1 === 0);
            let displayStatus = ehQuadrado ? `<b style="color:#2ecc71;">SIM (z = ${raiz})</b>` : `<span style="color:#7f8c8d;">NÃO (z ≈ ${raiz.toFixed(2)})</span>`;

            corpoTabela.innerHTML += `
                <tr>
                    <td>${i}</td>
                    <td>${mn}</td>
                    <td>(${mn})<sup>${xEscolhido}</sup> + 8<sup>${yEscolhido}</sup></td>
                    <td>${expressaoValor.toLocaleString('pt-BR')}</td>
                    <td>${displayStatus}</td>
                </tr>
            `;
        }
    }

    // Inicializa a interface progressiva
    document.getElementById('area-trabalho-m5').style.display = 'block';
    document.getElementById('m5-formalizacao').style.display = 'none';
    resetarPerguntasM5();
}

// VALIDADCÃO DAS ETAPAS DO QUIZ INVESTIGATIVO
function validarM5P1(correto) {
    const f = document.getElementById('m5-f1');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Excelente! Como a variável está alocada no expoente, estamos diante de um crescimento exponencial clássico.";
        document.getElementById('m5-p2').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Incorreto. Analise como os valores saltam rapidamente a cada incremento. Esse comportamento não é linear.";
    }
}

function validarM5P2(correto) {
    const f = document.getElementById('m5-f2');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Perfeito! Qualquer potência de base 2 gera um número par. Subtraindo 1 unidade exata, o resultado cai invariavelmente na classe dos números ímpares.";
        document.getElementById('m5-p3').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Incorreto. Pense de forma estrutural: uma potência de 2 é sempre par (2, 4, 8, 16...). O que acontece quando tiramos 1 de um número par?";
    }
}

function validarM5P3(correto) {
    const f = document.getElementById('m5-f3');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Dedução Algébrica Perfeita! Essa propriedade de redução de base composto para base prima é fundamental para manipulações analíticas.";
        document.getElementById('m5-p4').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Incorreto. Lembre-se das propriedades de potenciação vistas em sala: o número 8 é o produto de 2 x 2 x 2.";
    }
}

function validarM5P4(correto) {
    const f = document.getElementById('m5-f4');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Brilhante Conjectura! Se o quadrado de um número é ímpar, a sua raiz de origem estrutural e algébrica é obrigatoriamente um número ímpar.";
        document.getElementById('m5-p5').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Pense na paridade do produto: o produto de dois números pares resulta em um número par. Como nossa meta é um resultado ímpar?";
    }
}

function validarM5P5(correto) {
    const f = document.getElementById('m5-f5');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Visão Científica Correta! A busca computacional em intervalos finitos serve para coletar evidências e refutar hipóteses falsas, mas a validação geral exige a dominance algébrica abstrata.";
        document.getElementById('m5-p6').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Cuidado com a generalização ingênua! O fato de funcionar para os primeiros mil casos não garante matematicamente que não falhará no caso seguinte.";
    }
}

function validarM5P6(correto) {
    const f = document.getElementById('m5-f6');
    f.style.display = 'block';
    if (correto) {
        f.className = "feedback correto";
        f.innerHTML = "🎉 INVASÃO ANALÍTICA CONCLUÍDA! Você dominou o cerne do pensamento computacional aplicado à Teoria dos Números!";
        revelarDadosOcultosM5();
        exibirFormalizacaoM5();
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Análise superficial. A aritmética modular é uma ferramenta de filtragem teórica poderosa para provar a inexistência de soluções.";
    }
}

// REVELAÇÃO DOS CAMPOS OCULTOS APÓS A ETAPA DO QUIZ
function revelarDadosOcultosM5() {
    let mnReal = Math.pow(2, nEscolhido) - 1;
    let expressaoReal = Math.pow(mnReal, xEscolhido) + Math.pow(8, yEscolhido);
    let raizReal = Math.sqrt(expressaoReal);
    let ehQuadradoReal = (raizReal % 1 === 0);
    
    let displayStatusReal = ehQuadradoReal ? `<b style="color:#2ecc71;">SIM (z = ${raizReal})</b>` : `<span style="color:#e67e22; font-weight:bold;">NÃO (z ≈ ${raizReal.toFixed(2)})</span>`;

    document.getElementById('txt-mn-oculto').innerHTML = mnReal;
    document.getElementById('txt-res-oculto').innerHTML = expressaoReal.toLocaleString('pt-BR');
    document.getElementById('txt-z-oculto').innerHTML = displayStatusReal;
    document.getElementById(`m5-linha-${nEscolhido}`).style.backgroundColor = '#d4edda';
}

// RELATÓRIO TÉCNICO FORMAL
function exibirFormalizacaoM5() {
    const painel = document.getElementById('m5-formalizacao');
    painel.style.display = 'block';
    
    let mnFinal = Math.pow(2, nEscolhido) - 1;
    let somaFinal = Math.pow(mnFinal, xEscolhido) + Math.pow(8, yEscolhido);

    painel.innerHTML = `
        <h3>📝 Relatório de Formalização Avançada — Teoria dos Números</h3>
        <p>Parabéns! Você concluiu a jornada máxima de investigação matemática. Vamos traduzir suas descobertas experimentais para a linguagem formal acadêmica:</p>
        <ul>
            <li><b>Estrutura de Mersenne:</b> Confirmamos que para qualquer n ≥ 2, <b>M<sub>n</sub> ≡ 1 (mod 2)</b> (sendo uma estrutura estritamente ímpar).</li>
            <li><b>Análise da Expressão:</b> A sua varredura paramétrica específica para n = ${nEscolhido}, x = ${xEscolhido} e y = ${yEscolhido} resultou no valor de <b>${somaFinal.toLocaleString('pt-BR')}</b>.</li>
            <li><b>Raridade de Soluções Inteiras:</b> Através do Pensamento Computacional Finito, observamos empiricamente que os quadrados perfeitos exatos são extremamente raros no cenário das <b>Equações Diofantinas Exponenciais</b>.</li>
            <li><b>A Força das Congruências:</b> Na matemática avançada, o estudo dos resíduos quadráticos (como analisar a equação em módulos pequenos, como módulo 3 ou módulo 4) nos permite demonstrar matematicamente as barreiras de impossibilidade da equação para infinitos casos sem precisar rodar loops infinitos no computador.</li>
        </ul>
        <p style="margin-top: 15px; font-weight: bold; color: #8e44ad;">💡 Conclusão Pedagógica: O uso de computadores na matemática moderna apoia o levantamento de conjecturas sólidas, mas é o rigor analítico da Teoria dos Números que consolida a verdade matemática universal!</p>
    `;
}

function resetarPerguntasM5() {
    document.getElementById('m5-p1').style.display = 'block';
    for (let i = 2; i <= 6; i++) {
        document.getElementById(`m5-p${i}`).style.display = 'none';
    }
    document.querySelectorAll('.feedback').forEach(f => f.style.display = 'none');
}