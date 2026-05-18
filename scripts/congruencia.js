let cenarioAtual = '';

function obterDadosPotencia(x) {
    let base = (cenarioAtual === 'base2') ? 2 : 3;
    let valorCompleto = Math.pow(base, x);
    let unidade = valorCompleto % 10;
    return { completo: valorCompleto, unidade: unidade };
}

function iniciarLaboratorio(tipo) {
    cenarioAtual = tipo;
    const corpo = document.getElementById('corpo-tabela');
    const contexto = document.getElementById('contexto-texto');
    
    if (tipo === 'base2') {
        contexto.innerHTML = "📡 MONITORANDO: Servidor Alpha [Algoritmo de Chaves: f(x) = 2<sup>x</sup>]";
        document.getElementById('texto-p3').innerHTML = "<strong>3. Teste de Invasão Local:</strong> O firewall ocultou os dados dos pacotes seguintes. Baseado na ordem do ciclo de segurança que você mapeou, qual deve ser o dígito verificador exato para o pacote <strong>x = 5</strong>?";
        document.getElementById('texto-p5').innerHTML = "<strong>5. O Grande Salto Hacker:</strong> O servidor central vai emitir o pacote altamente criptografado de número <strong>x = 53</strong>. Use a lógica do resto da divisão para prever qual será o último dígito verificador desta chave e invadir o sistema:";
    } else {
        contexto.innerHTML = "📡 MONITORANDO: Servidor Beta [Algoritmo de Chaves: f(x) = 3<sup>x</sup>]";
        document.getElementById('texto-p3').innerHTML = "<strong>3. Teste de Invasão Local:</strong> O firewall ocultou os dados dos pacotes seguintes. Baseado na ordem do ciclo de segurança que você mapeou, qual deve ser o dígito verificador exato para o pacote <strong>x = 5</strong>?";
        document.getElementById('texto-p5').innerHTML = "<strong>5. O Grande Salto Hacker:</strong> O servidor central vai emitir o pacote altamente criptografado de número <strong>x = 42</strong>. Use a lógica do resto da divisão para prever qual será o último dígito verificador desta chave e invadir o sistema:";
    }

    document.getElementById('area-trabalho').style.display = 'block';
    document.getElementById('deducao-final').style.display = 'none';
    corpo.innerHTML = '';

    // Renderiza o monitoramento inicial de x=1 até x=6
    // Pacotes 1 a 4 exibem os dados hackeados; 5 e 6 estão protegidos por "?"
    for (let x = 1; x <= 6; x++) {
        let dados = obterDadosPotencia(x);
        let displayUnidade = (x <= 4) ? `<strong style="color: #2980b9;">${dados.unidade}</strong>` : `<span id="oculto-${x}" style="color: #e74c3c; font-weight: bold;">?</span>`;
        corpo.innerHTML += `<tr id="linha-${x}"><td><b>${x}</b></td><td>${dados.completo}</td><td>${displayUnidade}</td></tr>`;
    }

    resetarPerguntas();
}

function validarP1(escolhaCiclo) {
    const f = document.getElementById('f1');
    f.style.display = 'block';
    if (escolhaCiclo) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Alvo Mapeado! Você descobriu a falha: as terminações não são aleatórias, elas operam em um loop de repetição previsível.";
        document.getElementById('p2').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Varredura incorreta. Olhe atentamente para os números azuis na tabela: eles repetem a sequência padrão após algumas linhas.";
    }
}

function validarP2() {
    const resp = parseInt(document.getElementById('resp2').value);
    const f = document.getElementById('f2');
    f.style.display = 'block';

    if (resp === 4) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Padrão Decifrado! O loop do sistema leva exatamente 4 etapas para reiniciar. Temos o período da brecha de segurança.";
        document.getElementById('p3').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Período incorreto. Conte quantos dígitos distintos aparecem na sequência monitorada antes que o primeiro volte a aparecer.";
    }
}

function validarP3() {
    const resp = parseInt(document.getElementById('resp3').value);
    const f = document.getElementById('f3');
    let dadosX5 = obterDadosPotencia(5);
    let dadosX6 = obterDadosPotencia(6);

    f.style.display = 'block';
    if (resp === dadosX5.unidade) {
        f.className = "feedback correto";
        f.innerHTML = `✅ Injeção de Código Aceita! O ciclo resetou com sucesso. O pacote 5 termina em ${dadosX5.unidade}. Dados interceptados!`;
        
        // Revela as lacunas descriptografadas na tabela
        document.getElementById('oculto-5').innerHTML = dadosX5.unidade;
        document.getElementById('oculto-5').style.color = '#2ecc71';
        document.getElementById('oculto-6').innerHTML = dadosX6.unidade;
        document.getElementById('oculto-6').style.color = '#2ecc71';
        
        document.getElementById('p4').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = `❌ Acesso Negado. O firewall bloqueou o palpite. Lembre-se: o pacote 5 deve espelhar o primeiro elemento da sequência do ciclo.`;
    }
}

function validarP4(escolhaResto) {
    const f = document.getElementById('f4');
    f.style.display = 'block';
    if (escolhaResto) {
        f.className = "feedback correto";
        f.innerHTML = "✅ Engenharia Reversa Concluída! O 'Resto' da divisão é a chave simétrica: ele diz a posição exata de onde o pacote cai dentro do loop.";
        document.getElementById('p5').style.display = 'block';
    } else {
        f.className = "feedback errado";
        f.innerHTML = "❌ Falha na análise estrutural. O quociente só mostra quantas voltas o loop deu. Precisamos do indicador que mostra a posição exata da sobra.";
    }
}

function validar5() {
    const resp = parseInt(document.getElementById('resp5').value);
    const f = document.getElementById('f5');
    f.style.display = 'block';
    
    let gabarito = (cenarioAtual === 'base2') ? 2 : 9; 

    if (resp === gabarito) {
        f.className = "feedback correto";
        f.innerHTML = "🎉 INVASÃO BEM-SUCEDIDA! Você quebrou a segurança do servidor central antecipando a chave remota sem precisar calculá-la!";
        exibirConsolidacao();
    } else {
        f.className = "feedback errado";
        if (cenarioAtual === 'base2') {
            f.innerHTML = "❌ Assinatura incorreta. O firewall barrou. Dica: Divida o pacote 53 pelo período 4. Use o resto dessa conta como o novo expoente simples da base 2.";
        } else {
            f.innerHTML = "❌ Assinatura incorreta. O firewall barrou. Dica: Divida o pacote 42 pelo período 4. Use o resto dessa conta como o novo expoente simples da base 3.";
        }
    }
}

function exibirConsolidacao() {
    const painel = document.getElementById('deducao-final');
    painel.style.display = 'block';
    
    if (cenarioAtual === 'base2') {
        painel.innerHTML = `
            <h3>🔓 Relatório Técnico da Criptoanálise (Congruência)</h3>
            <p>Você utilizou as propriedades formais da aritmética modular para vencer o sistema:</p>
            <ul>
                <li>O comportamento cíclico do firewall opera no <b>Módulo 4</b>.</li>
                <li>Ao calcular o pacote remoto: <b>53 ÷ 4 = 13</b> com <b>Resto = 1</b>.</li>
                <li>Na linguagem algébrica oficial, mapeamos que: <b>53 ≡ 1 (mod 4)</b>.</li>
                <li>Conclusão: O rastro final de <b>2<sup>53</sup></b> é perfeitamente congruente e idêntico ao de <b>2<sup>1</sup></b>, encerrando no dígito verificador <b>2</b>.</li>
            </ul>
        `;
    } else {
        painel.innerHTML = `
            <h3>🔓 Relatório Técnico da Criptoanálise (Congruência)</h3>
            <p>Você utilizou as propriedades formais da aritmética modular para vencer o sistema:</p>
            <ul>
                <li>O comportamento cíclico do firewall opera no <b>Módulo 4</b>.</li>
                <li>Ao calcular o pacote remoto: <b>42 ÷ 4 = 10</b> com <b>Resto = 2</b>.</li>
                <li>Na linguagem algébrica oficial, mapeamos que: <b>42 ≡ 2 (mod 4)</b>.</li>
                <li>Conclusão: O rastro final de <b>3<sup>42</sup></b> é perfeitamente congruente e idêntico ao de <b>3<sup>2</sup></b>, encerrando no dígito verificador <b>9</b>.</li>
            </ul>
        `;
    }
}

function resetarPerguntas() {
    document.getElementById('p1').style.display = 'block';
    for (let i = 2; i <= 5; i++) {
        document.getElementById(`p${i}`).style.display = 'none';
        let inputField = document.getElementById(`resp${i}`);
        if(inputField) inputField.value = '';
    }
    document.querySelectorAll('.feedback').forEach(f => f.style.display = 'none');
}