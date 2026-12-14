/* ==========================================================================
   Portfólio pessoal - Matheus Felipe Garcia
   JavaScript puro (vanilla), sem frameworks nem bibliotecas.
   Funcionalidades:
     1. Tema claro/escuro salvo no localStorage
     2. Menu responsivo (hambúrguer)
     3. Destaque do link do menu conforme a seção visível
     4. Sombra no cabeçalho ao rolar
     5. Animação de entrada dos elementos e barras de idiomas
     6. Validação do formulário de contato
     7. Simulação de envio com modal de confirmação
     8. Ano automático no rodapé
   ========================================================================== */

// Marca que o JavaScript está ativo. O CSS só esconde os elementos
// animados quando esta classe existe, então sem JS o conteúdo continua visível.
document.documentElement.classList.add('js');

/* ---------- 1. TEMA CLARO/ESCURO ---------- */
const botaoTema = document.getElementById('botao-tema');

// Aplica o tema no <html> e guarda a escolha para as próximas visitas
function aplicarTema(tema) {
  document.documentElement.setAttribute('data-tema', tema);
  localStorage.setItem('tema', tema);
}

botaoTema.addEventListener('click', function () {
  const temaAtual = document.documentElement.getAttribute('data-tema');
  // Se está escuro, muda para claro; caso contrário, muda para escuro
  aplicarTema(temaAtual === 'escuro' ? 'claro' : 'escuro');
});

/* ---------- 2. MENU RESPONSIVO (HAMBÚRGUER) ---------- */
const botaoMenu = document.getElementById('botao-menu');
const menu = document.getElementById('menu');
const linksMenu = document.querySelectorAll('.menu-link');

// Abre ou fecha o menu. O parâmetro "abrir" é true para abrir e false para fechar.
function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botaoMenu.classList.toggle('aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', abrir);
  botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  document.body.classList.toggle('sem-rolagem', abrir);
}

botaoMenu.addEventListener('click', function () {
  alternarMenu(!menu.classList.contains('aberto'));
});

// Fecha o menu ao clicar em um link (no celular o usuário vai direto para a seção)
linksMenu.forEach(function (link) {
  link.addEventListener('click', function () {
    alternarMenu(false);
  });
});

// Fecha o menu se a tela for aumentada (ex.: girar o celular para paisagem)
window.addEventListener('resize', function () {
  if (window.innerWidth > 768) {
    alternarMenu(false);
  }
});

/* ---------- 3. DESTACAR A SEÇÃO VISÍVEL NO MENU ---------- */
const secoes = document.querySelectorAll('main section[id]');

// Marca como ativo o link do menu que aponta para a seção atual
function destacarLink(idSecao) {
  linksMenu.forEach(function (link) {
    const ativo = link.getAttribute('href') === '#' + idSecao;
    link.classList.toggle('ativo', ativo);
    if (ativo) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// Descobre qual seção está passando pelo terço superior da tela
function atualizarSecaoAtiva() {
  const referencia = window.scrollY + window.innerHeight / 3;
  let secaoAtual = secoes[0].id;

  secoes.forEach(function (secao) {
    if (secao.offsetTop <= referencia) {
      secaoAtual = secao.id;
    }
  });

  // Ao chegar no fim da página, a última seção (Contato) fica ativa
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    secaoAtual = secoes[secoes.length - 1].id;
  }

  destacarLink(secaoAtual);
}

/* ---------- 4. SOMBRA NO CABEÇALHO AO ROLAR ---------- */
const cabecalho = document.getElementById('topo');

function atualizarCabecalho() {
  cabecalho.classList.toggle('rolado', window.scrollY > 10);
}

// Um único "ouvinte" de rolagem atualiza o menu e o cabeçalho
window.addEventListener('scroll', function () {
  atualizarSecaoAtiva();
  atualizarCabecalho();
}, { passive: true });

// Executa uma vez ao carregar a página
atualizarSecaoAtiva();
atualizarCabecalho();

/* ---------- 5. ANIMAÇÃO DE ENTRADA E BARRAS DE IDIOMAS ---------- */
// IntersectionObserver avisa quando um elemento entra na área visível da tela
const elementosRevelar = document.querySelectorAll('.revelar');

// Preenche as barras de idioma com a largura indicada em data-nivel
function animarBarras(container) {
  container.querySelectorAll('.barra-preenchida').forEach(function (barra) {
    barra.style.width = barra.dataset.nivel + '%';
  });
}

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        animarBarras(entrada.target);
        observador.unobserve(entrada.target); // anima só uma vez
      }
    });
  }, { threshold: 0.15 });

  elementosRevelar.forEach(function (elemento) {
    observador.observe(elemento);
  });
} else {
  // Navegadores antigos: mostra tudo sem animação
  elementosRevelar.forEach(function (elemento) {
    elemento.classList.add('visivel');
  });
  animarBarras(document);
}

/* ---------- 6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO ---------- */
const formulario = document.getElementById('form-contato');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');

// Expressão regular para e-mail no formato usuario@dominio.com:
// texto sem espaços + "@" + domínio + "." + extensão de pelo menos 2 letras
const regexEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

// Mostra ou limpa o erro de um campo e pinta a borda de vermelho/verde
function definirErro(campo, mensagem) {
  const grupo = campo.parentElement;           // div.campo
  const textoErro = grupo.querySelector('.erro');

  textoErro.textContent = mensagem;
  grupo.classList.toggle('invalido', mensagem !== '');
  grupo.classList.toggle('valido', mensagem === '');
  campo.setAttribute('aria-invalid', mensagem !== '');
}

// Cada função valida um campo e retorna true (válido) ou false (inválido)
function validarNome() {
  const valor = campoNome.value.trim(); // trim() remove espaços nas pontas
  if (valor === '') {
    definirErro(campoNome, 'Por favor, informe seu nome.');
    return false;
  }
  if (valor.length < 3) {
    definirErro(campoNome, 'O nome deve ter pelo menos 3 caracteres.');
    return false;
  }
  definirErro(campoNome, '');
  return true;
}

function validarEmail() {
  const valor = campoEmail.value.trim();
  if (valor === '') {
    definirErro(campoEmail, 'Por favor, informe seu e-mail.');
    return false;
  }
  if (!regexEmail.test(valor)) {
    definirErro(campoEmail, 'Informe um e-mail válido, ex.: usuario@dominio.com');
    return false;
  }
  definirErro(campoEmail, '');
  return true;
}

function validarMensagem() {
  const valor = campoMensagem.value.trim();
  if (valor === '') {
    definirErro(campoMensagem, 'Por favor, escreva sua mensagem.');
    return false;
  }
  if (valor.length < 10) {
    definirErro(campoMensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    return false;
  }
  definirErro(campoMensagem, '');
  return true;
}

// Valida cada campo assim que o usuário sai dele (evento "blur")
campoNome.addEventListener('blur', validarNome);
campoEmail.addEventListener('blur', validarEmail);
campoMensagem.addEventListener('blur', validarMensagem);

// Enquanto digita, revalida apenas se o campo já estava marcado com erro
[[campoNome, validarNome], [campoEmail, validarEmail], [campoMensagem, validarMensagem]]
  .forEach(function (par) {
    par[0].addEventListener('input', function () {
      if (par[0].parentElement.classList.contains('invalido')) {
        par[1]();
      }
    });
  });

/* ---------- 7. SIMULAÇÃO DE ENVIO E MODAL ---------- */
const modal = document.getElementById('modal');
const botaoFecharModal = document.getElementById('modal-fechar');

formulario.addEventListener('submit', function (evento) {
  // Impede o envio real (a página não recarrega)
  evento.preventDefault();

  // Valida todos os campos (sem parar no primeiro, para mostrar todos os erros)
  const nomeOk = validarNome();
  const emailOk = validarEmail();
  const mensagemOk = validarMensagem();

  if (!(nomeOk && emailOk && mensagemOk)) {
    // Coloca o cursor no primeiro campo com erro
    const primeiroInvalido = formulario.querySelector('.invalido input, .invalido textarea');
    if (primeiroInvalido) {
      primeiroInvalido.focus();
    }
    return;
  }

  // Tudo certo: limpa o formulário e remove as cores de validação
  formulario.reset();
  formulario.querySelectorAll('.campo').forEach(function (grupo) {
    grupo.classList.remove('valido', 'invalido');
  });

  abrirModal();
});

function abrirModal() {
  modal.hidden = false;
  document.body.classList.add('sem-rolagem');
  botaoFecharModal.focus();
}

function fecharModal() {
  modal.hidden = true;
  document.body.classList.remove('sem-rolagem');
}

botaoFecharModal.addEventListener('click', fecharModal);

// Fecha o modal ao clicar fora da caixa
modal.addEventListener('click', function (evento) {
  if (evento.target === modal) {
    fecharModal();
  }
});

// Fecha o modal ou o menu com a tecla Esc
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') {
    if (!modal.hidden) {
      fecharModal();
    }
    if (menu.classList.contains('aberto')) {
      alternarMenu(false);
    }
  }
});

/* ---------- 8. ANO AUTOMÁTICO NO RODAPÉ ---------- */
document.getElementById('ano-atual').textContent = new Date().getFullYear();
