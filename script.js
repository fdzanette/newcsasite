/* ============================================================
   CSA — animações de entrada ao rolar (scroll reveal), JS puro

   As seções e cards aparecem suavemente ao entrarem na viewport.
   Respeita prefers-reduced-motion e tem failsafe para nunca deixar
   conteúdo preso oculto.
   ============================================================ */
(function () {
  'use strict';

  var prefereMenosMovimento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var seletoresReveal = [
    '.conteudo-principal-escrito',
    '.conteudo-secundario',
    '.selec-orient.card-item',
    '.fator-card',
    '.logo-img',
    '.natacao-img',
    '.conteudo-terciario-titulo',
    '.conteudo-quarto-titulo',
    '.lista-vantagens .tick-mark',
    '.secao-parceiros',
    '.onde-head',
    '.mapa-frame',
    '.ss-head',
    '.stat-card',
    '.parceiros-head',
    '.logo-card',
    '.foto-band-inner',
    '.ss-pilar',
    '.boarding-abertura',
    '.passo-card',
    '.escola-card',
    '.faq-item',
    '.boarding-cta-band'
  ];

  var alvos = document.querySelectorAll(seletoresReveal.join(','));

  if (prefereMenosMovimento || !('IntersectionObserver' in window)) {
    // Sem animação: apenas garante que tudo fique visível
    Array.prototype.forEach.call(alvos, function (el) {
      el.classList.add('reveal', 'is-visible');
    });
    return;
  }

  var revelar = function (el) { el.classList.add('is-visible'); };

  var observadorReveal = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        revelar(entrada.target);
        observadorReveal.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  var alturaViewport = window.innerHeight || 800;

  Array.prototype.forEach.call(alvos, function (el, i) {
    el.classList.add('reveal');
    // leve efeito cascata entre elementos vizinhos
    var pai = el.parentElement;
    var irmaos = pai ? Array.prototype.indexOf.call(pai.children, el) : i;
    el.style.transitionDelay = (Math.min(irmaos, 6) * 70) + 'ms';

    // Se já está na primeira dobra, revela de imediato (evita flash e conteúdo preso)
    if (el.getBoundingClientRect().top < alturaViewport * 0.92) {
      revelar(el);
    } else {
      observadorReveal.observe(el);
    }
  });

  // Failsafe: nunca deixar conteúdo preso oculto caso o observer não dispare
  setTimeout(function () {
    Array.prototype.forEach.call(alvos, function (el) { revelar(el); });
  }, 1600);
})();

/* ============================================================
   CSA — abas College / Boarding (scrollspy) + accordion de FAQ

   As duas trilhas ficam visíveis na mesma página (College primeiro).
   Os botões do topo rolam até a seção e destacam a trilha em foco.
   ============================================================ */
(function () {
  'use strict';

  var links = {
    'panel-college': document.getElementById('tab-college'),
    'panel-highschool': document.getElementById('tab-highschool')
  };

  function destacar(id) {
    Object.keys(links).forEach(function (chave) {
      var link = links[chave];
      if (!link) return;
      var ativo = (chave === id);
      link.classList.toggle('aba-ativa', ativo);
      if (ativo) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var paineis = ['panel-college', 'panel-highschool']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  // Destaque automático conforme a seção mais visível (scrollspy)
  if ('IntersectionObserver' in window && paineis.length) {
    var visibilidade = {};
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        visibilidade[e.target.id] = e.intersectionRatio;
      });
      var melhor = null;
      var maiorRazao = -1;
      paineis.forEach(function (p) {
        var r = visibilidade[p.id] || 0;
        if (r > maiorRazao) { maiorRazao = r; melhor = p.id; }
      });
      if (melhor) { destacar(melhor); }
    }, {
      rootMargin: '-140px 0px -40% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
    });
    paineis.forEach(function (p) { observador.observe(p); });
  }

  // Clique: destaca de imediato (o scroll suave e o offset são do CSS)
  Object.keys(links).forEach(function (id) {
    var link = links[id];
    if (link) {
      link.addEventListener('click', function () { destacar(id); });
    }
  });

  /* ---------- FAQ: accordion simples ---------- */
  var perguntas = document.querySelectorAll('.faq-pergunta');
  Array.prototype.forEach.call(perguntas, function (botao) {
    botao.addEventListener('click', function () {
      var expandido = botao.getAttribute('aria-expanded') === 'true';
      var resposta = botao.nextElementSibling;
      botao.setAttribute('aria-expanded', expandido ? 'false' : 'true');
      if (resposta) {
        if (expandido) { resposta.setAttribute('hidden', ''); }
        else { resposta.removeAttribute('hidden'); }
      }
    });
  });
})();

/* ============================================================
   CSA — Avalie seu perfil: campo dinâmico por esporte + roteamento
   de e-mail. Envio via mailto (abre o cliente de e-mail já endereçado).
   Regras de roteamento:
     - Trilha High School (qualquer esporte) -> fabricio@csauthority.com.br
     - Trilha College + Vôlei               -> bia@csauthority.com.br
     - Demais trilhas College               -> gustavo@csauthority.com.br
   ============================================================ */
(function () {
  'use strict';
  var esporte = document.getElementById('av-esporte');
  if (!esporte) return;
  var wrap = document.getElementById('av-dyn-wrap'),
      lab  = document.getElementById('av-dyn-label'),
      inp  = document.getElementById('av-dyn'),
      sel  = document.getElementById('av-dyn-sel'),
      form = document.getElementById('form-avaliar'),
      ok   = document.getElementById('av-ok');

  function lang() {
    try { return localStorage.getItem('csa-lang') === 'en' ? 'en' : 'pt'; }
    catch (e) { return 'pt'; }
  }

  var cfg = {
    'Tênis':     { t: 'input',  pt: 'UTR (se tiver) e melhor ranking', en: 'UTR (if any) and best ranking', ph_pt: 'Ex.: UTR 8 · ranking CBT', ph_en: 'e.g.: UTR 8 · national ranking' },
    'Vôlei':     { t: 'select', pt: 'Posição', en: 'Position', opts_pt: ['Levantador(a)', 'Oposto', 'Ponteiro', 'Central', 'Líbero'], opts_en: ['Setter', 'Opposite', 'Outside hitter', 'Middle blocker', 'Libero'] },
    'Natação':   { t: 'input',  pt: 'Melhor prova e tempo', en: 'Best event and time', ph_pt: 'Ex.: 100m livre — 52s', ph_en: 'e.g.: 100m free — 52s' },
    'Atletismo': { t: 'input',  pt: 'Prova e melhor marca', en: 'Event and best mark', ph_pt: 'Ex.: 400m — 48s', ph_en: 'e.g.: 400m — 48s' },
    'Golfe':     { t: 'input',  pt: 'Handicap', en: 'Handicap', ph_pt: 'Ex.: handicap 4', ph_en: 'e.g.: handicap 4' },
    'Esgrima':   { t: 'input',  pt: 'Arma e ranking', en: 'Weapon and ranking', ph_pt: 'Ex.: Florete — top 10 nacional', ph_en: 'e.g.: Foil — national top 10' },
    'Outro':     { t: 'input',  pt: 'Principal resultado esportivo', en: 'Main athletic result', ph_pt: 'Conte seu melhor resultado', ph_en: 'Tell us your best result' }
  };

  function applyDyn(reset) {
    var c = cfg[esporte.value], L = lang();
    if (!c) {
      wrap.hidden = true;
      inp.removeAttribute('name'); inp.removeAttribute('id');
      sel.removeAttribute('name'); sel.removeAttribute('id');
      return;
    }
    lab.textContent = (L === 'en' ? c.en : c.pt);
    wrap.hidden = false;
    if (c.t === 'select') {
      var prev = reset ? 0 : (sel.selectedIndex > 0 ? sel.selectedIndex : 0);
      inp.hidden = true; inp.removeAttribute('name'); inp.removeAttribute('id');
      sel.hidden = false; sel.setAttribute('name', 'detalhe'); sel.setAttribute('id', 'av-dyn');
      sel.removeAttribute('aria-hidden'); sel.removeAttribute('tabindex');
      var o = L === 'en' ? c.opts_en : c.opts_pt;
      var first = L === 'en' ? 'Select…' : 'Selecione…';
      sel.innerHTML = "<option value=''>" + first + "</option>" + o.map(function (x) { return '<option>' + x + '</option>'; }).join('');
      if (!reset && prev > 0 && prev < sel.options.length) sel.selectedIndex = prev;
    } else {
      var keep = reset ? '' : inp.value;
      sel.hidden = true; sel.removeAttribute('name'); sel.removeAttribute('id');
      sel.setAttribute('aria-hidden', 'true'); sel.setAttribute('tabindex', '-1');
      inp.hidden = false; inp.setAttribute('name', 'detalhe'); inp.setAttribute('id', 'av-dyn');
      inp.placeholder = (L === 'en' ? c.ph_en : c.ph_pt) || ''; inp.value = keep;
    }
    lab.setAttribute('for', 'av-dyn');
  }

  esporte.addEventListener('change', function () { applyDyn(true); });

  /* reaplica o rótulo do campo dinâmico ao trocar o idioma */
  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
    b.addEventListener('click', function () { setTimeout(function () { applyDyn(false); }, 0); });
  });

  function recipient(trilha, esp) {
    if (trilha === 'High School') return 'fabricio@csauthority.com.br';
    if (trilha === 'College' && esp === 'Vôlei') return 'bia@csauthority.com.br';
    return 'gustavo@csauthority.com.br';
  }

  var erro = document.getElementById('av-erro');

  if (form && ok) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (erro) erro.hidden = true;

      var fd = new FormData(form);
      /* honeypot: se o campo oculto veio preenchido, é bot — finge sucesso */
      if (((fd.get('_honey') || '') + '').trim() !== '') { form.hidden = true; ok.hidden = false; return; }

      var trilha = fd.get('trilha') || 'College';
      var esp = fd.get('esporte') || '';
      var to = recipient(trilha, esp);
      var nome = (fd.get('nome') || '').trim();
      var det = (fd.get('detalhe') || '').trim();

      var payload = {
        '_subject': 'Avaliação de perfil — ' + nome + ' (' + trilha + (esp ? ' / ' + esp : '') + ')',
        '_template': 'table',
        '_captcha': 'false',
        'Nome': nome,
        'Trilha': trilha,
        'Esporte': esp || '—'
      };
      if (det) payload[(lab.textContent || 'Detalhe')] = det;
      payload['Idade'] = fd.get('idade') || '—';
      payload['Estado (UF)'] = fd.get('uf') || '—';
      payload['WhatsApp'] = fd.get('whatsapp') || '—';
      payload['E-mail'] = fd.get('email') || '—';

      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(to), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function () {
          form.hidden = true;
          ok.hidden = false;
          ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
        .catch(function () {
          if (btn) btn.disabled = false;
          if (erro) { erro.hidden = false; erro.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        });
    });
  }
})();
