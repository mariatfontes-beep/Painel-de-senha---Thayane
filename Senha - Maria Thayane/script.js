let fila = [];
let historico = [];
let contadorSenhas = { normal: 0, preferencial: 0 };
let atendimentos = [];

setInterval(() => {
  document.getElementById("clock").innerText = new Date().toLocaleTimeString();
}, 1000);

function gerarSenha(tipo) {
  contadorSenhas[tipo]++;
  const senha = `${tipo[0].toUpperCase()}${String(contadorSenhas[tipo]).padStart(3, '0')}`;
  fila.push({ tipo, senha, horaChegada: new Date() });
  atualizarFila();
  alertBonito(`Senha ${senha} gerada!`);
}

function atualizarFila() {
  const filaDiv = document.getElementById("fila");
  filaDiv.innerHTML = fila.map(item =>
    `<div>${item.senha} — ${item.tipo.toUpperCase()}</div>`
  ).join('');
}

function chamarProximo() {
  if (fila.length === 0) {
    alertBonito("Nenhum paciente na fila!");
    return;
  }

  const preferenciais = fila.filter(f => f.tipo === "preferencial");
  const normais = fila.filter(f => f.tipo === "normal");
  let proximo;

  if (preferenciais.length >= 3 && historico.filter(h => h.tipo === "preferencial").length % 3 === 0) {
    proximo = normais.shift();
  } else {
    proximo = preferenciais.shift() || normais.shift();
  }

  fila = preferenciais.concat(normais);

  if (proximo) {
    document.getElementById("atual").innerText = `Chamando senha: ${proximo.senha}`;
    historico.push(proximo);
    atualizarFila();

    const duracao = Math.floor(Math.random() * 6) + 5;
    setTimeout(() => encerrarAtendimento(proximo, duracao), duracao * 1000);
  }
}

function encerrarAtendimento(atendido, duracao) {
  atendido.tempo = duracao;
  atendimentos.push(atendido);
  atualizarRelatorio();
  document.getElementById("atual").innerText = `Atendimento concluído: ${atendido.senha}`;
}

function atualizarRelatorio() {
  if (atendimentos.length === 0) return;
  const tma = (atendimentos.reduce((acc, a) => acc + a.tempo, 0) / atendimentos.length).toFixed(2);
  document.getElementById("relatorio").innerText = `TMA: ${tma}s | Total de atendimentos: ${atendimentos.length}`;
}

function abrirAgendamento() {
  document.getElementById("modal-agendamento").style.display = "flex";
}

function fecharAgendamento() {
  document.getElementById("modal-agendamento").style.display = "none";
}

function salvarAgendamento() {
  const nome = document.getElementById("nomeAgendamento").value;
  const data = document.getElementById("dataAgendamento").value;
  const hora = document.getElementById("horaAgendamento").value;

  if (!nome || !data || !hora) {
    alertBonito("Preencha todos os campos!");
    return;
  }
  alertBonito(`Agendamento confirmado para ${nome} — ${data} às ${hora}`);
  fecharAgendamento();
}

function alertBonito(msg) {
  const div = document.createElement('div');
  div.innerText = msg;
  div.style.position = 'fixed';
  div.style.bottom = '20px';
  div.style.right = '20px';
  div.style.background = '#43a047';
  div.style.color = 'white';
  div.style.padding = '12px 18px';
  div.style.borderRadius = '8px';
  div.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
  div.style.transition = 'opacity 0.5s';
  document.body.appendChild(div);
  setTimeout(() => { div.style.opacity = 0; }, 2500);
  setTimeout(() => div.remove(), 3000);
}
