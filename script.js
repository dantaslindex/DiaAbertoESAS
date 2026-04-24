/* ===========================
   ESAS — script.js
   =========================== */

// Ripple effect no botão
document.getElementById('btn-avaliar').addEventListener('click', function (e) {
  const ripple = this.querySelector('.btn-ripple');
  ripple.classList.remove('rippling');
  void ripple.offsetWidth; // reflow
  ripple.classList.add('rippling');
});

// Enter para submeter
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') calcular();
});

function calcular() {
  const nome      = document.getElementById('nome').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const notaRaw   = document.getElementById('nota').value;
  const nota      = parseFloat(notaRaw);

  const nomeInput = document.getElementById('nome');
  const matInput  = document.getElementById('matricula');
  const notaInput = document.getElementById('nota');
  const errNome   = document.getElementById('err-nome');
  const errMat    = document.getElementById('err-matricula');
  const errNota   = document.getElementById('err-nota');

  let ok = true;

  if (!nome) {
    errNome.style.display = 'block';
    nomeInput.classList.add('error');
    ok = false;
  } else {
    errNome.style.display = 'none';
    nomeInput.classList.remove('error');
  }

  if (!matricula) {
    errMat.style.display = 'block';
    matInput.classList.add('error');
    ok = false;
  } else {
    errMat.style.display = 'none';
    matInput.classList.remove('error');
  }

  if (!notaRaw || isNaN(nota) || nota < 0 || nota > 20) {
    errNota.style.display = 'block';
    notaInput.classList.add('error');
    ok = false;
  } else {
    errNota.style.display = 'none';
    notaInput.classList.remove('error');
  }

  if (!ok) return;

  mostrarResultado(nome, matricula, nota);
}

function mostrarResultado(nome, matricula, nota) {
  const section  = document.getElementById('result-section');
  const inner    = document.getElementById('result-inner');
  const rName    = document.getElementById('result-name');
  const rNota    = document.getElementById('result-nota-display');
  const rBadge   = document.getElementById('result-badge');
  const rMsg     = document.getElementById('result-msg');
  const rTips    = document.getElementById('result-tips');
  const rIcon    = document.getElementById('result-icon-char');

  // reset
  inner.className = 'result-inner';
  rTips.style.display = 'none';

  rName.textContent = nome + ' · Matrícula n.º ' + matricula;
  rNota.textContent = nota.toFixed(1);

  if (nota >= 17.5) {
    inner.classList.add('merit-high');
    rIcon.textContent = '★';
    rBadge.className = 'badge badge-success';
    rBadge.textContent = 'Excelente';
    rMsg.textContent =
      'Os teus resultados são excecionais! Com esta nota, garantirás a Bolsa de Mérito. ' +
      'Além disso, se mantiveres um comportamento exemplar, poderás concorrer também à ' +
      'Bolsa de Excelência. Continua assim — és um orgulho da ESAS!';

  } else if (nota > 14.5) {
    inner.classList.add('merit-ok');
    rIcon.textContent = '◆';
    rBadge.className = 'badge badge-info';
    rBadge.textContent = 'Muito bom';
    rMsg.textContent =
      'Muito bom trabalho! Se mantiveres esta média ao longo do ano, ' +
      'terás acesso à Bolsa de Mérito. Continua focado e determinado — ' +
      'estás no caminho certo!';

  } else if (nota >= 9) {
    inner.classList.add('warning');
    rIcon.textContent = '▲';
    rBadge.className = 'badge badge-warning';
    rBadge.textContent = 'A melhorar';
    rMsg.textContent =
      'O teu desempenho está dentro da média, mas existe margem para crescer significativamente. ' +
      'Esforça-te mais no próximo semestre para subires a nota e garantires melhores resultados académicos!';

  } else {
    inner.classList.add('danger');
    rIcon.textContent = '!';
    rBadge.className = 'badge badge-danger';
    rBadge.textContent = 'Atenção urgente';
    rMsg.textContent =
      'A tua nota coloca-te em sério risco de ficares com o módulo por fazer. ' +
      'É fundamental agires de imediato. Consulta as práticas de estudo abaixo e ' +
      'procura apoio junto dos teus professores sem demora.';
    rTips.style.display = 'block';
  }

  // mostra secção e faz scroll suave
  section.classList.add('visible');

  setTimeout(() => {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function resetar() {
  // limpa campos
  document.getElementById('nome').value = '';
  document.getElementById('matricula').value = '';
  document.getElementById('nota').value = '';

  // esconde resultado
  document.getElementById('result-section').classList.remove('visible');

  // scroll para o form
  document.getElementById('form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
