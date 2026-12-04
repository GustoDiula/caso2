let xp = 0;
let nivel = 1;
let heroHp = 100;
let faseAtual = 1;

// Estado do Boss atual
let bossHp = 100;
let bossMaxHp = 100;
let bossDano = 20;

// Banco de Missões por Fase (com validação da IA embutida)
const fases = {
  1: {
    titulo: "🗺️ Fase 1: Fundamentos",
    bossNome: "🐉 Boss 1: Dragão dos Algoritmos",
    bossEmoji: "👹",
    bossMaxHp: 100,
    bossDano: 20,
    bossPergunta: "Desafio de Ataque: Qual tag HTML cria um link clicável? (Ex: <a>)",
    bossResposta: "<a>",
    missoes: [
      {
        id: "m1",
        titulo: "Missão 1: Condicional em JS",
        enunciado: "Crie um 'if' verificando se a variável 'nota' é maior ou igual a 6.",
        placeholder: "if (nota >= 6) { ... }",
        xp: 40,
        danoBoss: 40,
        concluida: false,
        validarIA: (codigo) => {
          const limpo = codigo.replace(/\s+/g, '');
          if (!codigo.includes("if")) return { ok: false, msg: "🤖 IA: Faltou usar a estrutura condicional 'if'." };
          if (!limpo.includes("nota>=6") && !limpo.includes("6<=nota")) {
            return { ok: false, msg: "🤖 IA: Verifique a condição! Precisa testar se 'nota >= 6'." };
          }
          if (!codigo.includes("{") || !codigo.includes("}")) {
            return { ok: false, msg: "🤖 IA: Sintaxe incompleta. Abra e feche as chaves { } do bloco." };
          }
          return { ok: true, msg: "🤖 IA: Código perfeito! Sintaxe e lógica aprovadas." };
        }
      },
      {
        id: "m2",
        titulo: "Missão 2: Variável e Console",
        enunciado: "Declare uma variável 'heroi' usando let ou const e exiba no console.log().",
        placeholder: "const heroi = 'Mago';\nconsole.log(heroi);",
        xp: 50,
        danoBoss: 40,
        concluida: false,
        validarIA: (codigo) => {
          if (!codigo.includes("let ") && !codigo.includes("const ")) {
            return { ok: false, msg: "🤖 IA: Declare a variável usando 'let' ou 'const'." };
          }
          if (!codigo.includes("heroi")) {
            return { ok: false, msg: "🤖 IA: O nome da variável precisa ser 'heroi'." };
          }
          if (!codigo.includes("console.log")) {
            return { ok: false, msg: "🤖 IA: Use console.log(heroi) para imprimir o valor." };
          }
          return { ok: true, msg: "🤖 IA: Excelente! Variável declarada e exibida corretamente." };
        }
      }
    ]
  },
  2: {
    titulo: "🔥 Fase 2: Modo Difícil (Avançado)",
    bossNome: "💀 Boss Final: Titã do JavaScript",
    bossEmoji: "👾",
    bossMaxHp: 200,
    bossDano: 35,
    bossPergunta: "Ataque Crítico: Qual método transforma um texto JSON em objeto JS?",
    bossResposta: "JSON.parse",
    missoes: [
      {
        id: "m3",
        titulo: "Missão Difícil 1: Laço de Repetição (For)",
        enunciado: "Escreva um loop 'for' que conte de 1 até 5 usando a variável 'i'.",
        placeholder: "for (let i = 1; i <= 5; i++) { ... }",
        xp: 80,
        danoBoss: 80,
        concluida: false,
        validarIA: (codigo) => {
          const limpo = codigo.replace(/\s+/g, '');
          if (!codigo.includes("for")) return { ok: false, msg: "🤖 IA: Você precisa usar um laço 'for'." };
          if (!limpo.includes("i<=5") && !limpo.includes("i<6")) {
            return { ok: false, msg: "🤖 IA: O laço precisa ir até 5 (ex: i <= 5)." };
          }
          if (!limpo.includes("i++") && !limpo.includes("i+=1")) {
            return { ok: false, msg: "🤖 IA: Faltou incrementar a variável (i++)." };
          }
          return { ok: true, msg: "🤖 IA: Loop validado sem risco de loop infinito!" };
        }
      },
      {
        id: "m4",
        titulo: "Missão Difícil 2: Função de Soma",
        enunciado: "Crie uma 'function somar(a, b)' que use 'return a + b'.",
        placeholder: "function somar(a, b) {\n  return a + b;\n}",
        xp: 100,
        danoBoss: 80,
        concluida: false,
        validarIA: (codigo) => {
          const limpo = codigo.replace(/\s+/g, '');
          if (!codigo.includes("function somar")) {
            return { ok: false, msg: "🤖 IA: Crie a função exatamente com o nome 'function somar(a, b)'." };
          }
          if (!limpo.includes("returna+b") && !limpo.includes("return(a+b)")) {
            return { ok: false, msg: "🤖 IA: A função precisa retornar a soma usando 'return a + b;'." };
          }
          return { ok: true, msg: "🤖 IA: Função compilada com sucesso! Dano massivo aplicado no Boss!" };
        }
      }
    ]
  }
};

// Inicia o app e renderiza a Fase 1
function iniciarApp() {
  document.getElementById('splash').classList.add('hidden');
  carregarFase(1);
}

function mudarAba(idAba, botao) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(idAba).classList.add('active');
  botao.classList.add('active');
}

// Renderiza as missões e o Boss da fase atual
function carregarFase(numFase) {
  faseAtual = numFase;
  const dados = fases[numFase];

  document.getElementById('titulo-fase').innerText = dados.titulo;
  document.getElementById('boss-nome').innerText = dados.bossNome;
  document.getElementById('boss-emoji').innerText = dados.bossEmoji;
  document.getElementById('boss-pergunta').innerText = dados.bossPergunta;
  document.getElementById('resposta-boss').value = '';
  document.getElementById('btn-proximo-boss').classList.add('hidden');

  // Configura atributos do Boss
  bossHp = dados.bossMaxHp;
  bossMaxHp = dados.bossMaxHp;
  bossDano = dados.bossDano;
  atualizarBarraBoss();

  if (numFase === 2) {
    document.getElementById('boss-card').classList.add('hard-mode');
    document.getElementById('boss-status').innerText = "⚠️ MODO DIFÍCIL: Este Boss causa 35 de dano por erro!";
  }

  renderizarMissoes();
}

function renderizarMissoes() {
  const dados = fases[faseAtual];
  const container = document.getElementById('lista-missoes');
  container.innerHTML = '';

  const concluidas = dados.missoes.filter(m => m.concluida).length;
  document.getElementById('progresso-missoes').innerText = `${concluidas}/${dados.missoes.length} Missões`;

  dados.missoes.forEach((m, index) => {
    const card = document.createElement('div');
    card.className = `card ${m.concluida ? 'concluida' : ''}`;
    card.innerHTML = `
      <h3>${m.titulo}</h3>
      <p style="font-size: 13px; margin-top: 4px;">${m.enunciado}</p>
      <small style="color: #38bdf8;">Recompensa: +${m.xp} XP | Dano no Boss: -${m.danoBoss} HP</small>
      
      <textarea id="code-${m.id}" class="code-editor" placeholder="${m.placeholder}" ${m.concluida ? 'disabled' : ''}>${m.concluida ? '// Script aprovado pela IA!' : ''}</textarea>
      
      <div id="fb-${m.id}" class="ia-feedback">
        ${m.concluida ? '✅ Missão concluída e validada pela IA!' : '🤖 IA aguardando envio do script...'}
      </div>

      <button id="btn-${m.id}" onclick="enviarScriptParaIA(${index})" ${m.concluida ? 'disabled' : ''}>
        ${m.concluida ? '✅ Missão Pronta' : '🤖 Enviar Script para IA'}
      </button>
    `;
    container.appendChild(card);
  });
}

// IA embutida avalia o script digitado pelo aluno
function enviarScriptParaIA(indexMissao) {
  const missao = fases[faseAtual].missoes[indexMissao];
  const codigoDigitado = document.getElementById(`code-${missao.id}`).value.trim();
  const feedbackBox = document.getElementById(`fb-${missao.id}`);

  if (!codigoDigitado) {
    feedbackBox.innerText = "🤖 IA: O editor está vazio! Escreva o código antes de enviar.";
    feedbackBox.style.borderLeftColor = "#EF4444";
    return;
  }

  // Executa a validação da IA
  const resultado = missao.validarIA(codigoDigitado);
  feedbackBox.innerText = resultado.msg;

  if (resultado.ok) {
    feedbackBox.style.borderLeftColor = "#10B981";
    missao.concluida = true;

    // Recompensas e dano no Boss
    ganharXp(missao.xp);
    aplicarDanoBoss(missao.danoBoss);
    desbloquearMedalha('med-ia', '🏅 <strong>Aprovado pela IA</strong> — Script validado!');

    renderizarMissoes();
    verificarConclusaoTodasMissoes();
  } else {
    feedbackBox.style.borderLeftColor = "#EF4444";
  }
}

// Verifica se todas as missões da fase acabaram para liberar o Boss
function verificarConclusaoTodasMissoes() {
  const todasProntas = fases[faseAtual].missoes.every(m => m.concluida);
  if (todasProntas) {
    alert(`🎉 Todas as missões da Fase ${faseAtual} estão prontas! Vá para a aba "Boss" finalizar o Chefão!`);
    mudarAba('tab-batalha', document.querySelectorAll('.nav-btn')[1]);
  }
}

// Ataque direto na aba do Boss
function atacarBossComCodigo() {
  const resp = document.getElementById('resposta-boss').value.trim().toLowerCase();
  const esperada = fases[faseAtual].bossResposta.toLowerCase();

  if (resp.includes(esperada)) {
    aplicarDanoBoss(50);
    ganharXp(30);
    alert('⚔️ Acerto crítico! Você causou 50 de dano no Chefão!');
  } else {
    heroHp = Math.max(0, heroHp - bossDano);
    document.getElementById('hero-hp').innerText = heroHp;
    alert(`💥 Resposta incorreta! O Chefão contra-atacou (-${bossDano} HP).`);
    if (heroHp === 0) {
      alert('💀 Você ficou sem HP! Use uma poção na aba Herói ou recomece.');
    }
  }
}

function aplicarDanoBoss(dano) {
  bossHp = Math.max(0, bossHp - dano);
  atualizarBarraBoss();

  if (bossHp === 0) {
    if (faseAtual === 1) {
      desbloquearMedalha('med-boss1', '🏆 <strong>Matador de Dragões</strong> — Derrotou o Boss 1!');
      document.getElementById('boss-status').innerText = "🎉 Boss 1 Derrotado! O portal para a Fase Difícil abriu!";
      document.getElementById('btn-proximo-boss').classList.remove('hidden');
    } else {
      desbloquearMedalha('med-boss2', '👑 <strong>Mestre Full-Stack</strong> — Zerou o StudyQuest!');
      document.getElementById('boss-status').innerText = "👑 PARABÉNS! Você derrotou o Boss Final no Modo Difícil!";
    }
  }
}

function atualizarBarraBoss() {
  document.getElementById('boss-hp').innerText = bossHp;
  document.getElementById('boss-max-hp').innerText = bossMaxHp;
  const pct = (bossHp / bossMaxHp) * 100;
  document.getElementById('boss-fill').style.width = pct + '%';
}

// Avança para a Fase 2 (Missões e Boss mais difíceis)
function avancarParaFase2() {
  carregarFase(2);
  mudarAba('tab-mapa', document.querySelectorAll('.nav-btn')[0]);
  alert('🔥 Bem-vindo à Fase 2! As missões e o novo Boss estão muito mais difíceis.');
}

function ganharXp(qtd) {
  xp += qtd;
  nivel = Math.floor(xp / 100) + 1;
  document.getElementById('hero-xp').innerText = xp;
  document.getElementById('hero-lvl').innerText = nivel;
}

function desbloquearMedalha(id, textoHtml) {
  const el = document.getElementById(id);
  el.style.opacity = '1';
  el.innerHTML = textoHtml;
}

function mudarClasse() {
  document.getElementById('classe-atual').innerText = document.getElementById('classe-select').value;
}

function usarPocao() {
  heroHp = Math.min(100, heroHp + 30);
  document.getElementById('hero-hp').innerText = heroHp;
  alert('🧪 HP restaurado em +30 pontos!');
}